const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");
const Livre = require("./Livre");
const Utilisateur = require("./Utilisateur");

class CritereLecture extends Model {}

CritereLecture.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  id_livre: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Livre,
      key: "id_livre",
    },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
  utilisateur_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Utilisateur,
      key: "id",
    },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
  duree_estimee: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  age_recommande: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  difficulte: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  date_ajout: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  date_modif: {
    type: DataTypes.DATE,
    allowNull: true,
  }
}, {
  sequelize,
  modelName: "CritereLecture",
  tableName: "CritereLectures", // Assurez-vous que le nom de la table est correct
  timestamps: true,            // Pour gérer les dates de création et modification
  paranoid: true,              // Pour la suppression douce (si nécessaire)
  freezeTableName: true,       // Empêche l'ajout automatique du "s" au nom de la table
});

// Associations avec ON UPDATE CASCADE et ON DELETE CASCADE
Livre.hasMany(CritereLecture, { foreignKey: "id_livre", onDelete: "CASCADE", onUpdate: "CASCADE" });
Utilisateur.hasMany(CritereLecture, { foreignKey: "utilisateur_id", onDelete: "CASCADE", onUpdate: "CASCADE" });

CritereLecture.belongsTo(Livre, { foreignKey: "id_livre", onDelete: "CASCADE", onUpdate: "CASCADE" });
CritereLecture.belongsTo(Utilisateur, { foreignKey: "utilisateur_id", onDelete: "CASCADE", onUpdate: "CASCADE" });

module.exports = CritereLecture;
