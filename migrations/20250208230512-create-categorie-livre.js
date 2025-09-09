'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    console.log('Starting migration...');
    // Créer la table CategorieLivre
    await queryInterface.createTable('CategorieLivres', {
      id_categorie: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
      },
      nom: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      statut: {
        type: Sequelize.STRING,
        allowNull: false,
        defaultValue: 'actif',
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
    // Supprimer la table CategorieLivre si la migration est annulée
    await queryInterface.dropTable('CategorieLivres');
  },
};
