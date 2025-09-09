const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");
const Reunion = require("./Reunion");
const Utilisateur = require("./Utilisateur");

class ParticipeReunion extends Model {}

ParticipeReunion.init({
  id_reunion: {
    type: DataTypes.INTEGER,
    references: {
      model: Reunion,
      key: "id",
    },
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
  },
  id_utilisateur: {
    type: DataTypes.INTEGER,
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
  }
}, {
  sequelize,
  modelName: 'ParticipeReunion',
  tableName: 'participereunion',  // Nom de la table
  timestamps: false,  // Pas de timestamps
  freezeTableName: true // Evite que le nom de la table soit au pluriel
});

// Relations many-to-many
Reunion.belongsToMany(Utilisateur, { 
  through: ParticipeReunion, 
  foreignKey: "id_reunion", 
  onDelete: "CASCADE", 
  onUpdate: "CASCADE" 
});

Utilisateur.belongsToMany(Reunion, { 
  through: ParticipeReunion, 
  foreignKey: "id_utilisateur", 
  onDelete: "CASCADE", 
  onUpdate: "CASCADE" 
});

module.exports = ParticipeReunion;
