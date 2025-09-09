const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");

class CategorieLivre extends Model {}

CategorieLivre.init({
  id_categorie: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    allowNull: false,
    autoIncrement: true,
  },
  nom: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  statut: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'actif', // Valeur par défaut
  },
  date_ajout: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  date_modif: {
    type: DataTypes.DATE,
    allowNull: true,
  }
}, {
  sequelize,
  modelName: "CategorieLivre",
  tableName: "categorielivre", // Assurez-vous que le nom de la table est correct
  timestamps: true,            // Pour les dates de création/édition
  paranoid: true,              // Pour la suppression douce si nécessaire
  freezeTableName: true,       // Empêche Sequelize d'ajouter un "s" au nom de la table
});

module.exports = CategorieLivre;
