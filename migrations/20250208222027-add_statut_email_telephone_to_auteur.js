// migrations/<timestamp>-add_statut_email_telephone_to_auteur.js

'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('Auteurs', 'statut', {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'actif'
    });
    await queryInterface.addColumn('Auteurs', 'e_mail', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    });
    await queryInterface.addColumn('Auteurs', 'telephone', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('Auteurs', 'statut');
    await queryInterface.removeColumn('Auteurs', 'e_mail');
    await queryInterface.removeColumn('Auteurs', 'telephone');
  }
};
