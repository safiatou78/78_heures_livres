const { sequelize } = require("../models");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("Actualite", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      titre: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      contenu: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      image_associe: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      video_associe: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      statut: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: "brouillon",
      },
      date_ajout: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      date_modif: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      id_user: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: Utilisateur,
          key: "id",  // Référence à la clé primaire de l'utilisateur
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      },
      
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("Actualite");
  },
};
