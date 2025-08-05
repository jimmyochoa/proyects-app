const express = require('express');
const router = express.Router();
const db = require('../../models');
const { proyect } = db;

// Lista JSON
router.get('/', async (req, res) => {
  const data = await proyect.findAll();
  res.json(data);
});

// Uno solo
router.get('/:id', async (req, res) => {
  const item = await proyect.findByPk(req.params.id);
  if (!item) return res.status(404).json({ error: 'No encontrado' });
  res.json(item);
});

// Crear
router.post('/', async (req, res) => {
  try {
    const nuevo = await proyect.create(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(400).json({ error: 'Error al crear', details: err });
  }
});

module.exports = router;
