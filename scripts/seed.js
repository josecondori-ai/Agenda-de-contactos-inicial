require('dotenv').config();
const mongoose = require('mongoose');
const Contact = require('../models/contact');

async function run() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/agenda_contactos_dev';
  await mongoose.connect(mongoUri);

  await Contact.deleteMany({});

  const data = [
    { name: 'Ada Lovelace', email: 'ada@computing.org', phone: '+44 20 7946 0958', company: 'Analytical Engines', notes: 'Pionera de la programación.' },
    { name: 'Alan Turing', email: 'alan@bletchley.uk', phone: '+44 20 7000 1943', company: 'Turing Lab', notes: 'Criptoanálisis y computabilidad.' },
    { name: 'Grace Hopper', email: 'grace@navy.mil', phone: '+1 202 555 0123', company: 'US Navy', notes: 'Compiladores y COBOL.' },
    { name: 'Linus Torvalds', email: 'linus@kernel.org', phone: '+358 9 123 4567', company: 'Linux Foundation', notes: 'Kernel Linux y Git.' },
    { name: 'Margaret Hamilton', email: 'margaret@apollo.nasa', phone: '+1 617 555 0142', company: 'MIT', notes: 'Ingeniería de software para el Apollo.' },
    { name: 'Tim Berners-Lee', email: 'tim@w3.org', phone: '+44 20 7946 0000', company: 'W3C', notes: 'Inventor de la World Wide Web.' },
    { name: 'Katherine Johnson', email: 'katherine@nasa.gov', phone: '+1 202 555 0175', company: 'NASA', notes: 'Cálculos orbitales del programa espacial.' },
    { name: 'Hedy Lamarr', email: 'hedy@spread.spectrum', phone: '+1 310 555 0199', company: 'Frecuencia Salto', notes: 'Co-inventora del espectro ensanchado.' },
    { name: 'Dennis Ritchie', email: 'dennis@bell-labs.com', phone: '+1 908 555 0101', company: 'Bell Labs', notes: 'Lenguaje C y Unix.' },
    { name: 'Ken Thompson', email: 'ken@bell-labs.com', phone: '+1 908 555 0102', company: 'Bell Labs', notes: 'Unix y B/Go.' },
    { name: 'Radia Perlman', email: 'radia@spanning-tree.net', phone: '+1 415 555 0133', company: 'Sun Microsystems', notes: 'Madre de Internet, STP.' },
    { name: 'Guido van Rossum', email: 'guido@python.org', phone: '+31 20 555 0100', company: 'Python', notes: 'Creador de Python.' },
    { name: 'Barbara Liskov', email: 'barbara@mit.edu', phone: '+1 617 555 0110', company: 'MIT', notes: 'Sustitución de Liskov, sistemas distribuidos.' },
    { name: 'Bjarne Stroustrup', email: 'bjarne@cplusplus.com', phone: '+45 33 555 0120', company: 'C++', notes: 'Creador de C++.' }
  ];

  const inserted = await Contact.insertMany(data);
  console.log(`✅ Insertados ${inserted.length} contactos.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error('❌ Error en seed:', err);
  process.exit(1);
});


