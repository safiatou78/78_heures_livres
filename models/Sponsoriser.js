const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class Sponsoriser extends Model {}

Sponsoriser.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  montant: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  id_eve: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Evenements',
      key: 'id_eve',
    },
  },
  id_partenaire: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Partenaire',
      key: 'id',
    },
  },
  id_utilisateur: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Utilisateur',
      key: 'id',
    },
  },
  date_ajout: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  date_modif: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'Sponsoriser',
  tableName: 'sponsoriser', // Assurez-vous que le nom de la table est correct
  timestamps: false,       // Pas de timestamps automatiques
  freezeTableName: true,   // Empêche Sequelize de renommer la table
});

module.exports = Sponsoriser;
