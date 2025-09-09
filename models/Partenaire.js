const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Partenaire extends Model {}

Partenaire.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false
  },
  type: {
    type: DataTypes.STRING, // Exemple : "Maison d'édition", "Librairie", "Entreprise"
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  contact: {
    type: DataTypes.STRING,
    allowNull: false
  },
  adresse: {
    type: DataTypes.STRING,
    allowNull: false
  },
  siteweb: {
    type: DataTypes.STRING,
    allowNull: true
  },
  date_ajout: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  date_modif: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  sequelize,
  modelName: 'Partenaire',
  tableName: 'partenaire',
  timestamps: false,
  freezeTableName: true // Empêche l'ajout automatique du "s" au nom de la table
});

module.exports = Partenaire;
