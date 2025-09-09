'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('abonnementAuteur', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      id_auteur: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Auteur', 
          key: 'id_auteur',
        },
      },
      description: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      utilisateur: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Utilisateur',
          key: 'id',
        },
      },
      date_abonnement: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      fin_abonnement: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      date_modif: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('abonnementAuteur');
  },
};
