const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database.js');

class Utilisateur extends Model {}

Utilisateur.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  prenom: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  e_mail: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  
  statut: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '1',
  },
  adresse: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Administrateur',
  },
  m_pass: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  photo :{
    type: DataTypes.STRING,
    allowNull : true,
  },
  date_inscription: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  sequelize,
  modelName: 'Utilisateur',
  tableName: 'utilisateur',
  timestamps: false, // Désactive les timestamps automatiques
  freezeTableName: true, // Ne pas renommer la table
});

module.exports = Utilisateur;
