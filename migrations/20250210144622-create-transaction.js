"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("Transaction", {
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
          model: "Livre", // Nom de la table des livres
          key: "id_livre"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      },
      id_utilisateur: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Utilisateur", // Nom de la table des utilisateurs
          key: "id"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      },
      montant: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      description :{
        type: Sequelize.STRING,
        allowNull: true
      },
      statut: {
        type: Sequelize.STRING,
        allowNull: false
      },
      date_transaction: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("Transaction");
  }
};
