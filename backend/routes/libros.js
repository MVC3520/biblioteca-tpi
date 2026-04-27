const express = require('express');
const router = express.Router();
const { Libro } = require('../models/relaciones');

// Obtener todos los libros
router.get('/', async (req, res) => {
  try {
    const libros = await Libro.findAll();
    res.json(libros);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener un libro por ID
router.get('/:id', async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    if (!libro) return res.status(404).json({ error: 'Libro no encontrado' });
    res.json(libro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear nuevo libro
router.post('/', async (req, res) => {
  try {
    const { titulo, autor, isbn, anio, ejemplares_totales } = req.body;
    const nuevoLibro = await Libro.create({
      titulo,
      autor,
      isbn,
      anio,
      ejemplares_totales,
      ejemplares_disponibles: ejemplares_totales,
    });
    res.status(201).json(nuevoLibro);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar libro (solo si no tiene préstamos asociados)
router.delete('/:id', async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    if (!libro) return res.status(404).json({ error: 'Libro no encontrado' });
    await libro.destroy();
    res.json({ mensaje: 'Libro eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// Actualizar libro
router.put('/:id', async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);
    if (!libro) return res.status(404).json({ error: 'Libro no encontrado' });
    await libro.update(req.body);
    res.json(libro);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
module.exports = router;