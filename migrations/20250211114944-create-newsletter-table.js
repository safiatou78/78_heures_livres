const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.createTable('Newsletters', {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      email_utilisateur: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isEmail: true, // Valider le format de l'email
        },
      },
      date_abonnement: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      fin_abonnement: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      statut: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'actif', // Par défaut, l'abonnement est actif
      },
      utilisateur: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Utilisateur',  // Référence à la table Utilisateur
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      id_actu: {
        type: DataTypes.INTEGER,
        allowNull: true, // Ce champ peut être null s'il n'est pas associé à une actualité
        references: {
          model: 'Actualite',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      date_ajout: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      date_modif: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('Newsletter');
  },
};
