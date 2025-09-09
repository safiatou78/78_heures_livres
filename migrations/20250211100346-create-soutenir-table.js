'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Soutenir', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      id_auteur: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Auteur', // Nom de la table Auteur
          key: 'id_auteur', // Clé primaire de la table Auteur
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      id_utilisateur: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Utilisateur', // Nom de la table Utilisateur
          key: 'id', // Clé primaire de la table Utilisateur
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      montant: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },
      date_ajout: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      date_prise_en_compte: {
        type: Sequelize.DATE,
        allowNull: true, // Peut être null si le soutien n'est pas encore pris en compte
      },
      date_modif: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Soutenir');
  },
};
