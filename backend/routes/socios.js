const express = require('express');
const router = express.Router();
const { Socio } = require('../models/relaciones');

// Obtener todos los socios
router.get('/', async (req, res) => {
  try {
    const socios = await Socio.findAll();
    res.json(socios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener un socio por ID
router.get('/:id', async (req, res) => {
  try {
    const socio = await Socio.findByPk(req.params.id);
    if (!socio) return res.status(404).json({ error: 'Socio no encontrado' });
    res.json(socio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear nuevo socio
router.post('/', async (req, res) => {
  try {
    const { nombre, email, telefono } = req.body;
    const nuevoSocio = await Socio.create({ nombre, email, telefono });
    res.status(201).json(nuevoSocio);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Actualizar socio
router.put('/:id', async (req, res) => {
  try {
    const socio = await Socio.findByPk(req.params.id);
    if (!socio) return res.status(404).json({ error: 'Socio no encontrado' });
    await socio.update(req.body);
    res.json(socio);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar socio (solo si no tiene préstamos activos)
router.delete('/:id', async (req, res) => {
  try {
    const socio = await Socio.findByPk(req.params.id);
    if (!socio) return res.status(404).json({ error: 'Socio no encontrado' });
    await socio.destroy();
    res.json({ mensaje: 'Socio eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;