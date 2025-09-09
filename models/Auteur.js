const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/database");

class Auteur extends Model {}

Auteur.init(
  {
    id_auteur: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    biographie: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    photo: {
      type: DataTypes.STRING(255), // Augmenté pour stocker des URLs ou chemins de fichiers
      allowNull: false,
    },
    siteWeb: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    date_naissance: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    nationalite: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    statut: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'actif', // Valeur par défaut
    },
    e_mail: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, // pour garantir que l'e-mail est unique
    },
    telephone: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, // ou false si ce champ est obligatoire
    },
    date_ajout: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    date_modif: {
      type: DataTypes.DATE,
      allowNull: true,
    }
  },
  {
    sequelize,
    modelName: "Auteur",
    tableName: "auteur", // Assurer que le nom de la table est correct
    timestamps: false, // Si tu ne veux pas utiliser les timestamps "createdAt" et "updatedAt"
  }
);

module.exports = Auteur;
