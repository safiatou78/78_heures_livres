"use strict";
const Auteur = require('../models/Auteur');
const CategorieLivre = require('../models/CategorieLivre');
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("Livre", {
      id_livre: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      id_categorie: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "CategorieLivre", // Doit correspondre au nom exact de la table
          key: "id_categorie",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      id_auteur: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Auteur", // Doit correspondre au nom exact de la table
          key: "id_auteur",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      titre: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      statut: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: "Non vendue",
      },
      prix: {
        type: Sequelize.DECIMAL(8, 2),
        allowNull: false,
      },
      image_couverture: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      format: {
        type: Sequelize.STRING(100),
        allowNull: false,
        defaultValue: "jpeg",
      },
      date_ajout: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      date_modif: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("Livre");
  },
};
