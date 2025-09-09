"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("CritereLecture", {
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
          model: "Livre",
          key: "id_livre"
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
      },
      utilisateur_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Utilisateur",
          key: "id"
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
      },
      duree_estimee: {
        type: Sequelize.STRING,
        allowNull: true
      },
      age_recommande: {
        type: Sequelize.STRING,
        allowNull: false
      },
      difficulte: {
        type: Sequelize.STRING,
        allowNull: true
      },
      date_ajout: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      },
      date_modif: {
        type: Sequelize.DATE,
        allowNull: true,
        defaultValue: Sequelize.NOW
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("CritereLecture");
  }
};
