const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database'); // Votre connexion Sequelize
const Auteur = require('./Auteur'); // Assurez-vous que le chemin est correct
const Evenement = require('./Evenement'); // Assurez-vous que le chemin est correct

class EventAuteur extends Model {}

EventAuteur.init({
  evenement_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Evenement,
      key: 'id_eve',
    },
    allowNull: false,
  },
  auteur_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Auteur,
      key: 'id_auteur',
    },
    allowNull: false,
  }
}, {
  sequelize,
  modelName: 'EventAuteur',
  tableName: 'EventAuteurs', // Assurez-vous que le nom de la table est correct
  timestamps: false,         // Vous pouvez l'activer si vous souhaitez avoir des timestamps
  freezeTableName: true,     // Empêche l'ajout automatique du "s" au nom de la table
});

// Vous pouvez ajouter des associations ici, si nécessaire.

module.exports = EventAuteur;
