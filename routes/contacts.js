const express = require('express');
const Contact = require('../models/contact');

const router = express.Router();

// Listado
router.get('/', async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.render('contacts/index', { contacts });
});

// Nuevo - form
router.get('/contacts/new', (req, res) => {
  res.render('contacts/new');
});

// Crear
router.post('/contacts', async (req, res) => {
  try {
    const { name, email, phone, company, notes } = req.body;
    await Contact.create({ name, email, phone, company, notes });
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(400).send('Error al crear el contacto');
  }
});

// Mostrar
router.get('/contacts/:id', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).send('Contacto no encontrado');
    res.render('contacts/show', { contact });
  } catch (err) {
    console.error(err);
    res.status(400).send('Error al cargar el contacto');
  }
});

// Editar - form
router.get('/contacts/:id/edit', async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).send('Contacto no encontrado');
    res.render('contacts/edit', { contact });
  } catch (err) {
    console.error(err);
    res.status(400).send('Error al cargar el formulario');
  }
});

// Actualizar
router.put('/contacts/:id', async (req, res) => {
  try {
    const { name, email, phone, company, notes } = req.body;
    await Contact.findByIdAndUpdate(
      req.params.id,
      { name, email, phone, company, notes },
      { runValidators: true }
    );
    res.redirect(`/contacts/${req.params.id}`);
  } catch (err) {
    console.error(err);
    res.status(400).send('Error al actualizar el contacto');
  }
});

// Eliminar
router.delete('/contacts/:id', async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(400).send('Error al eliminar el contacto');
  }
});

module.exports = router;


