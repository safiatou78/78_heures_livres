const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");

class Evenement extends Model {}

Evenement.init({
  id_eve: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
    allowNull: false,
  },
  titre: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  lieu: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  organisateur: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  date_ajout: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  date_modif :{
    type: DataTypes.DATE,
    allowNull: true,
  }
}, {
  sequelize,
  modelName: "Evenement",
  tableName: "Evenements", // Assurez-vous que le nom de la table est correct
  timestamps: true,        // Pour gérer les dates de création et modification
  freezeTableName: true,   // Empêche l'ajout automatique du "s" au nom de la table
});

// Vous pouvez ajouter des associations ici, si nécessaire, comme par exemple avec un autre modèle.

module.exports = Evenement;
