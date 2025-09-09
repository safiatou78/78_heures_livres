"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("AvisLivre", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
      },
      id_livre: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Livre", // Nom de la table en base
          key: "id_livre"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      },
      utilisateur_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Utilisateur", // Nom de la table en base
          key: "id"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      },
      note: {
        type: Sequelize.INTEGER,
        allowNull: true,
        validate: {
          min: 1,
          max: 5
        }
      },
      commentaire: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      date_interaction: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
      },
      
      date_modif: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("AvisLivre");
  }
};
