const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");
const Utilisateur = require("./Utilisateur");
const Evenement = require("./Evenement");

class Reunion extends Model {}

Reunion.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  titre: {
    type: DataTypes.STRING,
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
  organisateur: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Utilisateur,
      key: "id",
    },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
  date_ajout: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  date_modif: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  id_event: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Evenements',
      key: 'id_eve',
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  },
}, {
  sequelize,
  modelName: 'Reunion',
  tableName: 'reunion',  // Assurez-vous que le nom de la table est correct
  timestamps: false,     // Pas de timestamps
  freezeTableName: true  // Evite la modification du nom de la table
});

// Définir les associations
Reunion.belongsTo(Utilisateur, { foreignKey: "organisateur", onDelete: "CASCADE", onUpdate: "CASCADE" });
Reunion.belongsTo(Evenement, { foreignKey: "id_event", onDelete: "CASCADE", onUpdate: "CASCADE" });

module.exports = Reunion;
