const express = require('express');
const router = express.Router();
const db = require('../models');
const { proyect } = db;

// Vista lista
router.get('/', async (req, res) => {
  const proyectos = await proyect.findAll();
  res.render('proyects/index', { proyectos });
});

// Vista formulario
router.get('/add', (req, res) => {
  res.render('proyects/add');
});

// Guardar
router.post('/save', async (req, res) => {
  await proyect.create({
    grupo: req.body.grupo,
    titulo: req.body.titulo,
    calificacion: req.body.calificacion
  });
  res.redirect('/proyects');
});

// Ver uno
router.get('/:id', async (req, res) => {
  const p = await proyect.findByPk(req.params.id);
  res.render('proyects/view', { proyect: p });
});

module.exports = router;
