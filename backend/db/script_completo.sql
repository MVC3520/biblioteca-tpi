-- Crear base de datos (si no existe)
CREATE DATABASE IF NOT EXISTS biblioteca_db;
USE biblioteca_db;

-- 1. Tabla socios
DROP TABLE IF EXISTS multas;
DROP TABLE IF EXISTS prestamos;
DROP TABLE IF EXISTS libros;
DROP TABLE IF EXISTS socios;

CREATE TABLE socios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    fecha_registro DATE DEFAULT (CURDATE()),
    estado ENUM('activo', 'inactivo') DEFAULT 'activo'
);

-- 2. Tabla libros
CREATE TABLE libros (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    isbn VARCHAR(20) UNIQUE,
    anio INT,
    ejemplares_totales INT DEFAULT 1 CHECK (ejemplares_totales >= 0),
    ejemplares_disponibles INT DEFAULT 1 CHECK (ejemplares_disponibles >= 0)
);

-- 3. Tabla prestamos
CREATE TABLE prestamos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    socio_id INT NOT NULL,
    libro_id INT NOT NULL,
    fecha_prestamo DATE DEFAULT (CURDATE()),
    fecha_devolucion_esperada DATE NOT NULL,
    fecha_devolucion_real DATE,
    estado ENUM('prestado', 'devuelto', 'vencido') DEFAULT 'prestado',
    FOREIGN KEY (socio_id) REFERENCES socios(id) ON DELETE RESTRICT,
    FOREIGN KEY (libro_id) REFERENCES libros(id) ON DELETE RESTRICT
);

-- 4. Tabla multas
CREATE TABLE multas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    socio_id INT NOT NULL,
    prestamo_id INT NOT NULL,
    monto DECIMAL(10,2) NOT NULL CHECK (monto >= 0),
    fecha_multa DATE DEFAULT (CURDATE()),
    pagada BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (socio_id) REFERENCES socios(id),
    FOREIGN KEY (prestamo_id) REFERENCES prestamos(id)
);

-- Índices
CREATE INDEX idx_titulo_libros ON libros(titulo);
CREATE INDEX idx_prestamos_socio_estado ON prestamos(socio_id, estado);

-- Función para calcular multa
DELIMITER //
CREATE FUNCTION calcular_multa(fecha_esperada DATE, fecha_real DATE)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    DECLARE dias_retraso INT;
    DECLARE monto DECIMAL(10,2);
    SET dias_retraso = DATEDIFF(fecha_real, fecha_esperada);
    IF dias_retraso <= 0 THEN
        SET monto = 0;
    ELSE
        SET monto = dias_retraso * 100; -- 100 por día de retraso
    END IF;
    RETURN monto;
END //
DELIMITER ;

-- Procedimiento registrar préstamo (con transacción)
DELIMITER //
CREATE PROCEDURE registrar_prestamo(
    IN p_socio_id INT,
    IN p_libro_id INT,
    IN p_dias_prestamo INT
)
BEGIN
    DECLARE disponible INT;
    DECLARE socio_activo VARCHAR(10);
    
    START TRANSACTION;
    
    -- Verificar socio activo
    SELECT estado INTO socio_activo FROM socios WHERE id = p_socio_id FOR UPDATE;
    IF socio_activo != 'activo' THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El socio no está activo';
    END IF;
    
    -- Verificar disponibilidad
    SELECT ejemplares_disponibles INTO disponible FROM libros WHERE id = p_libro_id FOR UPDATE;
    IF disponible <= 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'No hay ejemplares disponibles';
    END IF;
    
    -- Registrar préstamo
    INSERT INTO prestamos (socio_id, libro_id, fecha_devolucion_esperada)
    VALUES (p_socio_id, p_libro_id, CURDATE() + INTERVAL p_dias_prestamo DAY);
    
    -- Actualizar stock
    UPDATE libros SET ejemplares_disponibles = ejemplares_disponibles - 1 WHERE id = p_libro_id;
    
    COMMIT;
END //
DELIMITER ;

-- Procedimiento registrar devolución
DELIMITER //
CREATE PROCEDURE registrar_devolucion(
    IN p_prestamo_id INT,
    IN p_fecha_real DATE
)
BEGIN
    DECLARE v_socio_id INT;
    DECLARE v_libro_id INT;
    DECLARE v_fecha_esperada DATE;
    DECLARE v_multa DECIMAL(10,2);
    
    START TRANSACTION;
    
    -- Obtener datos del préstamo
    SELECT socio_id, libro_id, fecha_devolucion_esperada INTO v_socio_id, v_libro_id, v_fecha_esperada
    FROM prestamos WHERE id = p_prestamo_id FOR UPDATE;
    
    -- Calcular multa
    SET v_multa = calcular_multa(v_fecha_esperada, p_fecha_real);
    
    -- Actualizar préstamo
    UPDATE prestamos 
    SET fecha_devolucion_real = p_fecha_real, estado = 'devuelto'
    WHERE id = p_prestamo_id;
    
    -- Incrementar disponibilidad del libro
    UPDATE libros SET ejemplares_disponibles = ejemplares_disponibles + 1 WHERE id = v_libro_id;
    
    -- Insertar multa si corresponde
    IF v_multa > 0 THEN
        INSERT INTO multas (socio_id, prestamo_id, monto) VALUES (v_socio_id, p_prestamo_id, v_multa);
    END IF;
    
    COMMIT;
END //
DELIMITER ;

-- Trigger para actualizar estado a 'vencido' automáticamente
DELIMITER //
CREATE TRIGGER trigger_actualizar_vencido
BEFORE UPDATE ON prestamos
FOR EACH ROW
BEGIN
    IF NEW.estado = 'prestado' AND NEW.fecha_devolucion_esperada < CURDATE() THEN
        SET NEW.estado = 'vencido';
    END IF;
END //
DELIMITER ;

-- Vista 1: Préstamos activos (no devueltos ni vencidos)
CREATE OR REPLACE VIEW vista_prestamos_activos AS
SELECT 
    p.id AS prestamo_id,
    s.nombre AS socio,
    l.titulo AS libro,
    p.fecha_prestamo,
    p.fecha_devolucion_esperada,
    p.estado
FROM prestamos p
JOIN socios s ON p.socio_id = s.id
JOIN libros l ON p.libro_id = l.id
WHERE p.estado = 'prestado';

-- Vista 2: Libros más prestados
CREATE OR REPLACE VIEW vista_libros_mas_prestados AS
SELECT 
    l.id,
    l.titulo,
    l.autor,
    COUNT(p.id) AS total_prestamos
FROM libros l
LEFT JOIN prestamos p ON l.id = p.libro_id
GROUP BY l.id, l.titulo, l.autor
ORDER BY total_prestamos DESC;

-- Datos de prueba
INSERT INTO socios (nombre, email, telefono) VALUES
('Juan Pérez', 'juan@example.com', '111111111'),
('María López', 'maria@example.com', '222222222'),
('Carlos Ruiz', 'carlos@example.com', '333333333');

INSERT INTO libros (titulo, autor, isbn, anio, ejemplares_totales, ejemplares_disponibles) VALUES
('Cien años de soledad', 'Gabriel García Márquez', '978-84-376-0494-7', 1967, 3, 3),
('El Quijote', 'Miguel de Cervantes', '978-84-376-0495-8', 1605, 2, 2),
('La sombra del viento', 'Carlos Ruiz Zafón', '978-84-376-0496-5', 2001, 1, 1);

-- Insertar un préstamo de ejemplo (fecha esperada pasada para probar vencimiento)
INSERT INTO prestamos (socio_id, libro_id, fecha_prestamo, fecha_devolucion_esperada, estado)
VALUES (1, 1, CURDATE() - INTERVAL 10 DAY, CURDATE() - INTERVAL 3 DAY, 'prestado');