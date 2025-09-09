const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");
const Utilisateur = require("./Utilisateur");
const Auteur = require("./Auteur");

class Soutenir extends Model {}

Soutenir.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  id_auteur: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Auteur,
      key: "id_auteur", // Clé primaire dans le modèle Auteur
    },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
  id_utilisateur: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Utilisateur,
      key: "id", // Clé primaire dans le modèle Utilisateur
    },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
  montant: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  date_ajout: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  date_prise_en_compte: {
    type: DataTypes.DATE,
    allowNull: true, // Peut être null si le soutien n'est pas encore pris en compte
  },
  date_modif: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'Soutenir',
  tableName: 'soutenir',  // Assurez-vous que le nom de la table est correct
  timestamps: false,     // Pas de timestamps
  freezeTableName: true  // Evite la modification du nom de la table
});

// Définir les associations
Soutenir.belongsTo(Auteur, { foreignKey: "id_auteur", onDelete: "CASCADE", onUpdate: "CASCADE" });
Soutenir.belongsTo(Utilisateur, { foreignKey: "id_utilisateur", onDelete: "CASCADE", onUpdate: "CASCADE" });

module.exports = Soutenir;
