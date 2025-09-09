const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Utilisateur = require("../models/Utilisateur");

class Actualite extends Model {}

Actualite.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    titre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contenu: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    image_associe: {
      type: DataTypes.STRING, // Assumer que c'est un chemin d'image
      allowNull: true, // Peut être null si aucune image n'est fournie
    },
    video_associe: {
      type: DataTypes.STRING, // Assumer que c'est un lien vers la vidéo
      allowNull: true, // Peut être null si aucune vidéo n'est fournie
    },
    statut: {
      type: DataTypes.STRING, // Par exemple, "publiée", "brouillon"
      allowNull: false,
      defaultValue: "brouillon", // Par défaut, statut est "brouillon"
    },
    date_ajout: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    date_modif: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    id_user: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Utilisateur,
        key: "id", // Référence à la clé primaire de l'utilisateur
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    sequelize,
    modelName: "Actualite",
    tableName: "actualite", // Assurer que le nom de la table est correct
    timestamps: false, // Si tu ne veux pas utiliser les timestamps "createdAt" et "updatedAt"
  }
);

// Définir les associations
Actualite.belongsTo(Utilisateur, { foreignKey: "id_user", onDelete: "CASCADE", onUpdate: "CASCADE" });

module.exports = Actualite;
