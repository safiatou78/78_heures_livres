const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");

const CategorieLivre = require("./CategorieLivre");
const Auteur = require("./Auteur");

class Livre extends Model {}

Livre.init(
  {
    id_livre: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    id_categorie: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    id_auteur: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    titre: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    statut: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: 'Non vendue',
    },
    prix: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: false,
    },
    image_couverture: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    format: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: "jpeg",
    },
    date_ajout: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    date_modif: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Livre",  // Nom du modèle
    tableName: "Livre",  // Nom de la table
    timestamps: false,   // Pas de timestamp (date de création/modification)
  }
);

// Définition des relations (clés étrangères)
Livre.associate = (models) => {
  // Clé étrangère vers CatégorieLivre avec 'CASCADE' pour la suppression et la mise à jour
  Livre.belongsTo(models.CategorieLivre, {
    foreignKey: "id_categorie",
    targetKey: "id_categorie",
    onUpdate: "CASCADE",
    onDelete: "CASCADE",
  });

  // Clé étrangère vers Auteur avec 'CASCADE' pour la suppression et la mise à jour
  Livre.belongsTo(models.Auteur, {
    foreignKey: "id_auteur",
    targetKey: "id_auteur",
    onUpdate: "CASCADE",
    onDelete: "CASCADE",
  });
};

module.exports = Livre;
