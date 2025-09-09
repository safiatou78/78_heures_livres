'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Sponsoriser', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      montant: {
        type: Sequelize.FLOAT,
        allowNull: false
      },
      description:{
        type: Sequelize.TEXT,
        allowNull: true
      },
      id_eve: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Evenements', // Assurez-vous que le modèle Evenements existe
          key: 'id_eve'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      id_partenaire: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Partenaire', // Assurez-vous que le modèle Partenaires existe
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      id_utilisateur: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Utilisateur', // Assurez-vous que le modèle Utilisateurs existe
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      date_ajout: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      date_modif: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Sponsoriser');
  }
};
