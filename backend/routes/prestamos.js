const express = require('express');
const router = express.Router();
const sequelize = require('../config/db');
const { Prestamo, Socio, Libro } = require('../models/relaciones');

// Obtener todos los préstamos con relaciones
router.get('/', async (req, res) => {
  try {
    const prestamos = await Prestamo.findAll({
      include: ['Socio', 'Libro']
    });
    res.json(prestamos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Registrar préstamo (llama al procedimiento almacenado)
router.post('/registrar', async (req, res) => {
  const { socio_id, libro_id, dias } = req.body;
  try {
    await sequelize.query('CALL registrar_prestamo(:socio_id, :libro_id, :dias)', {
      replacements: { socio_id, libro_id, dias },
      type: sequelize.QueryTypes.RAW,
    });
    res.status(201).json({ mensaje: 'Préstamo registrado exitosamente' });
  } catch (error) {
    res.status(500).json({ error: error.original?.sqlMessage || error.message });
  }
});

// Registrar devolución (llama al procedimiento almacenado)
router.put('/devolver/:id', async (req, res) => {
  const prestamoId = req.params.id;
  const fechaReal = req.body.fecha_real || new Date().toISOString().slice(0,10);
  try {
    await sequelize.query('CALL registrar_devolucion(:prestamo_id, :fecha_real)', {
      replacements: { prestamo_id: prestamoId, fecha_real: fechaReal },
      type: sequelize.QueryTypes.RAW,
    });
    res.json({ mensaje: 'Devolución registrada exitosamente' });
  } catch (error) {
    res.status(500).json({ error: error.original?.sqlMessage || error.message });
  }
});

// Vista: préstamos activos
router.get('/vistas/prestamos-activos', async (req, res) => {
  try {
    const [results] = await sequelize.query('SELECT * FROM vista_prestamos_activos');
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Vista: libros más prestados
router.get('/vistas/libros-mas-prestados', async (req, res) => {
  try {
    const [results] = await sequelize.query('SELECT * FROM vista_libros_mas_prestados');
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;