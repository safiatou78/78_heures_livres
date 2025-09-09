const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");
const Evenement = require("./Evenement");
const Utilisateur = require("./Utilisateur");

class EvenementParticipant extends Model {}

EvenementParticipant.init({
  id :{
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  utilisateur_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Utilisateur,
      key: "id",
    },
  },
  evenement_id: {
    type: DataTypes.CHAR(10),
    allowNull: false,
    references: {
      model: Evenement,
      key: "id_eve",
    },
  },
  date_ajout: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  date_modif: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  sequelize,
  modelName: "EvenementParticipant",
  tableName: "EvenementParticipants", // Assurez-vous que le nom de la table est correct
  timestamps: true,        // Pour gérer les dates de création et modification
  freezeTableName: true,   // Empêche l'ajout automatique du "s" au nom de la table
});

// Vous pouvez ajouter des associations ici, si nécessaire.

module.exports = EvenementParticipant;
