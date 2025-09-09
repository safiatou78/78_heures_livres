'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Auteurs', {
      id_auteur: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      biographie: {
        type: Sequelize.STRING(10),
        allowNull: true,
      },
      photo: {
        type: Sequelize.STRING(255), 
        allowNull: true,
      },
      siteWeb: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      date_naissance: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      nationalite: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      date_ajout: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Auteurs');
  }
};
