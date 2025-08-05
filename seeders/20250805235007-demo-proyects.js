'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('proyects', [
      {
        grupo: 'Grupo A',
        titulo: 'Sistema de Gestión Académica',
        calificacion: 90,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        grupo: 'Grupo B',
        titulo: 'Plataforma de E-learning con Node.js',
        calificacion: 95,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        grupo: 'Grupo C',
        titulo: 'Monitor de Servidores con IoT',
        calificacion: 88,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        grupo: 'Grupo D',
        titulo: 'Aplicación de Reconocimiento Facial',
        calificacion: 93,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        grupo: 'Grupo E',
        titulo: 'Dashboard de Análisis de Datos con Python',
        calificacion: 97,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('proyects', null, {});
  }
};
