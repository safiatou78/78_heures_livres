const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database.js');

class Action extends Model {}

Action.init({
  id_action: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  action_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  action_description: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  permission: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  active: {
    type: DataTypes.SMALLINT,
    defaultValue: 1,
  },
  entite_asso: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  date_creation: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  date_modification: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'Action',
  tableName: 't_action',
  timestamps: false, // Désactive les timestamps automatiques
  freezeTableName: true, // Ne pas renommer la table
});

module.exports = Action;
