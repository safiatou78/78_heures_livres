const { Model, DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Actualite = require("./Actualite");
const Auteur = require("./Auteur");

class ActualiteAuteur extends Model {}

ActualiteAuteur.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    id_actu: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Actualite, // Référence directe au modèle
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    id_auteur: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Auteur, // Référence directe au modèle
        key: "id_auteur",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    date_interaction: {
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
    modelName: "ActualiteAuteur",
    tableName: "actualiteauteur", // Évite que Sequelize ne mette un 's' automatiquement
    timestamps: false, // Désactive la gestion automatique des timestamps
  }
);

// Définition des associations
ActualiteAuteur.belongsTo(Actualite, { foreignKey: "id_actu", onDelete: "CASCADE" });
ActualiteAuteur.belongsTo(Auteur, { foreignKey: "id_auteur", onDelete: "CASCADE" });

module.exports = ActualiteAuteur;
