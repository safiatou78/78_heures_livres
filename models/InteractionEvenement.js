const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Utilisateur = require('./Utilisateur'); // Assure-toi que le modèle User est correctement importé
const Evenement = require('./Evenement'); // Assure-toi que le modèle Evenement est correctement importé

class InteractionEvenement extends Model {}

InteractionEvenement.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_eve: {
      type: DataTypes.INTEGER,
      references: {
        model: Evenement,
        key: 'id_eve',
      }
    },
    contenu: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    date_interaction: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    utilisateur: {
      type: DataTypes.INTEGER,
      references: {
        model: Utilisateur,
        key: 'id'
      }
    },
    date_modif: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  },
  {
    sequelize,
    modelName: 'InteractionEvenement',
    tableName: 'interactionEvenement',
    timestamps: false
  }
);

module.exports = InteractionEvenement;
