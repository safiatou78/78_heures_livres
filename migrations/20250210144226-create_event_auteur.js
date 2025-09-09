"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("EventAuteur", {
      evenement_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Evenements", // Nom de la table des événements
          key: "id_eve"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      },
      auteur_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "Auteur", // Nom de la table des auteurs
          key: "id_auteur"
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE"
      },
      
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("EventAuteur");
  }
};
