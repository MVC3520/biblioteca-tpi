# Sistema de Biblioteca - Trabajo Práctico Integrador

> **Base de Datos 2 | 1° Cuatrimestre 2026**
> Tecnologías: React + Node.js + Express + Sequelize + MySQL

## Descripción

Sistema completo de gestión de biblioteca que permite administrar socios, libros, préstamos y multas.
Cumple con todos los requisitos del TPI: constraints, procedimientos almacenados, funciones, triggers, vistas, índices, transacciones, ORM y frontend React funcional.

---

## Requisitos previos

Antes de comenzar, asegurate de tener instalado:

- **Node.js** (versión 18 o superior) → [Descargar](https://nodejs.org/)
- **MySQL** (o MariaDB) → [Descargar MySQL](https://dev.mysql.com/downloads/installer/)
- **Git** (opcional, solo si clonás el repositorio)
- Un editor de código (por ejemplo, VS Code)
- **Opcional pero recomendado:** MySQL Workbench (para gestionar la BD visualmente)

> ⚠️ **Importante:** Verificá que el servicio de MySQL esté corriendo antes de continuar.
>
> - **Windows**: Abrí el "Administrador de tareas" → Servicios → buscá `MySQL` o `MYSQL80` y asegurate de que esté "En ejecución". También podés ejecutar en CMD como administrador: `net start MySQL80` (el nombre puede variar).
> - **Linux/macOS**: `sudo systemctl status mysql` o `sudo service mysql status`.

---

## Instalación y configuración paso a paso

### 1️⃣ Descargar el proyecto

- Si recibiste un archivo **ZIP**: descomprimilo en una carpeta, por ejemplo `mi-app-biblioteca`.
- Si usás **Git**:
  ```bash
  git clone <url-del-repo> mi-app-biblioteca
  cd mi-app-biblioteca
  ```

### 2️⃣ Crear y configurar la base de datos (MySQL)

#### Opción A: Usando MySQL Workbench (recomendado)

1. Abrí MySQL Workbench y conectate a tu servidor local (`localhost`, puerto `3306`, usuario `root`).
2. Creá una nueva base de datos llamada `biblioteca_db` (puede ser desde el ícono de crear esquema o con SQL).
3. Abrí el archivo `backend/db/script_completo.sql` (desde File → Open SQL Script).
4. Ejecutá todo el script (botón ⚡ o `Ctrl+Shift+Enter`).
5. Verificá que no haya errores y que se hayan creado las tablas (`socios`, `libros`, `prestamos`, `multas`).

#### Opción B: Desde la línea de comandos

**bash**

```
# Acceder a MySQL (ingresá tu contraseña cuando la pida)
mysql -u root -p

# Dentro de MySQL, ejecutar:
CREATE DATABASE IF NOT EXISTS biblioteca_db;
USE biblioteca_db;
SOURCE /ruta/completa/hacia/backend/db/script_completo.sql;
EXIT;
```

> ⚠️ En Windows, la ruta debe usar barras normales `C:/Users/...` o dobles barras invertidas `C:\\Users\\...`.
> Si la ruta contiene espacios, usá `SOURCE "C:\ruta con espacios\script_completo.sql"`.

### 3️⃣ Configurar el backend (Node.js + Express)

Abrí una terminal y navegá a la carpeta `backend`:

**bash**

```
cd mi-app-biblioteca/backend
```

#### Instalar dependencias:

**bash**

```
npm install
```

> Si `npm install` falla por permisos en Linux/macOS:
> `sudo chown -R $(whoami) ~/.npm`

#### Configurar variables de entorno:

Creá (o editá) el archivo `.env` dentro de `backend/` con el siguiente contenido (ajustá los valores según tu MySQL):

**env**

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=biblioteca_db
PORT=3000
```

> 📝 Si tu usuario de MySQL es `root` y no tiene contraseña, dejá `DB_PASSWORD=` en blanco.

#### Iniciar el servidor backend:

**bash**

```
npm run dev
```

Deberías ver en consola:

```
✅ Conexión a MySQL establecida.
🚀 Servidor corriendo en http://localhost:3000
```

**No cierres esta terminal** – el backend debe quedar corriendo.

> Si aparece un error con `nodemon`, instalalo globalmente: `npm install -g nodemon` y volvé a ejecutar `npm run dev`.

### 4️⃣ Configurar el frontend (React + Vite)

Abrí **otra terminal** (sin cerrar la del backend) y navegá a la carpeta `frontend`:

**bash**

```
cd mi-app-biblioteca/frontend
```

#### Instalar dependencias:

**bash**

```
npm install
```

#### Iniciar el servidor frontend:

**bash**

```
npm run dev
```

Verás algo como:

```
  VITE v5.x.x  ready in ... ms
  ➜  Local:   http://localhost:5173/
```

> Si el puerto `5173` ya está ocupado, Vite te preguntará si querés usar otro. Aceptá con `y` o cambiá el puerto manualmente en `vite.config.js`.

### 5️⃣ Abrir la aplicación

Abrí tu navegador y visitá: **[http://localhost:5173](http://localhost:5173/)**

Ya podés usar el sistema: gestionar socios, libros, registrar préstamos, devoluciones, y consultar las vistas.

---

## Probar el sistema – ejemplos rápidos

* **Socios** : hacé clic en "Socios" → agregar, editar o eliminar.
* **Libros** : agregá libros con título, autor, ISBN, año y cantidad de ejemplares.
* **Préstamos** : seleccioná un socio, un libro y la cantidad de días → registrar préstamo.
  Luego, desde la misma tabla, presioná "Devolver" para registrar la devolución (la multa se calcula automáticamente si hay demora).
* **Vistas** : en la página de "Préstamos" también se muestran los préstamos activos y los libros más prestados (datos obtenidos de las vistas de la BD).

---

## Estructura del proyecto

**text**

```
mi-app-biblioteca/
├── backend/
│   ├── config/            # Conexión a BD con Sequelize
│   ├── models/            # Modelos Socio, Libro, Prestamo, Multa y relaciones
│   ├── routes/            # Endpoints API (socios, libros, prestamos)
│   ├── db/                # script_completo.sql (tablas, procedimientos, triggers, vistas)
│   ├── .env               # Variables de entorno
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/    # SociosList, LibrosList, PrestamosList, Home
│   │   ├── services/      # Configuración de Axios (api.js)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## Consejos adicionales para evitar problemas

### Antes de empezar:

* Asegurate de que **MySQL** esté instalado y el servicio corriendo.
* Verificá que **Node.js** sea versión 18 o superior (`node -v`).
* Usá  **dos terminales** : una para el backend, otra para el frontend.

### Si el backend no arranca porque el puerto 3000 está ocupado:

* Cambiá el puerto en el archivo `.env` (ej: `PORT=3001`) y actualizá la variable `baseURL` en `frontend/src/services/api.js` con el nuevo puerto.

### Si el frontend no carga los datos (tablas vacías):

* Revisá que el backend esté corriendo (debe mostrar `✅ Conexión a MySQL establecida`).
* Comprobá que la base de datos `biblioteca_db` tenga las tablas con datos de prueba (ejecutá `SELECT * FROM socios` en MySQL).

### Para limpiar la instalación y empezar de cero:

**bash**

```
cd backend
rm -rf node_modules package-lock.json
npm install
cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### Cómo salir de los servidores:

* En cada terminal, presioná `Ctrl + C` y luego `Y` (si pregunta) para detener el proceso.

---

## Solución de problemas comunes

| Problema                                                      | Posible causa                                            | Solución                                                                                                 |
| ------------------------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `Error: Unknown database 'biblioteca_db'`                   | La base de datos no fue creada.                          | Ejecutá `CREATE DATABASE biblioteca_db;` en MySQL.                                                     |
| `Access denied for user 'root'`                             | Contraseña incorrecta en `.env`.                      | Verificá `DB_PASSWORD` en `.env`.                                                                    |
| El backend no arranca, puerto 3000 en uso.                    | Otro proceso usando el puerto.                           | Cambiá `PORT` en `.env` (ej: `3001`) y actualizá `baseURL` en `frontend/src/services/api.js`. |
| `Cannot GET /` en el backend                                | Es normal, el backend solo responde en `/api/...`.     | No es un error. Accedé al frontend en `http://localhost:5173`.                                         |
| La pantalla del frontend se ve en blanco.                     | Falta el archivo `vite.config.js` o algún componente. | Verificá que todos los archivos de `frontend/` estén presentes y reiniciá `npm run dev`.           |
| Los estilos no se aplican.                                    | No se reemplazó `index.css`.                          | Copiá el contenido completo de `frontend/src/index.css` (proporcionado en el código).                 |
| Error al registrar préstamo: "No hay ejemplares disponibles" | El libro tiene `ejemplares_disponibles = 0`.           | Agregá más ejemplares al libro o devolvé alguno.                                                       |
| `nodemon` no se encuentra                                   | Faltó instalar nodemon globalmente.                     | Ejecutá `npm install -g nodemon` y luego `npm run dev`.                                              |

---

## Scripts útiles

* **Backend**
  `npm run dev` → inicio con recarga automática (nodemon)
  `npm start` → inicio normal
* **Frontend**
  `npm run dev` → servidor de desarrollo Vite
  `npm run build` → compilar para producción
  `npm run preview` → previsualizar compilación

---

## Licencia y créditos

Trabajo práctico desarrollado para la asignatura **Base de Datos 2** – 1° Cuatrimestre 2026.
Docentes: Cabrera, Miguel – Aguirre, Ulises – Gómez, Facundo.

**No está permitida la copia total o parcial sin el debido entendimiento del código.**
El uso de este proyecto como base para otros TPI está permitido siempre que se cite al autor original.

---

## Mejoras posibles (extras que suman puntos)

* Autenticación de usuarios (login con JWT)
* Panel de administración con estadísticas en tiempo real
* Docker para levantar todo el entorno
* Agregar MongoDB para registrar logs de préstamos (requisito para nota ≥ 6)
* Tests automatizados con Jest
