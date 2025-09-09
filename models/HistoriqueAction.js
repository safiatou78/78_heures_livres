const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database.js');

const Utilisateur = require('./Utilisateur');
const Action = require('./t_action.js');

class HistoriqueAction extends Model {}

HistoriqueAction.init({
  id_historique: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  utilisateur_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Utilisateur,
      key: 'id',
    },
    onDelete: 'RESTRICT',
    onUpdate: 'RESTRICT',
  },
  action_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Action,
      key: 'id_action',
    },
    onDelete: 'RESTRICT',
    onUpdate: 'RESTRICT',
  },
  date_action: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true, // Par défaut, l'action est active
  },
}, {
  sequelize,
  modelName: 'HistoriqueAction',
  tableName: 'HistoriqueAction',
  timestamps: false,
  freezeTableName: true, // Empêche l'ajout automatique du "s" au nom de la table
});

// Relations
Utilisateur.hasMany(HistoriqueAction, { foreignKey: 'utilisateur_id' });
Action.hasMany(HistoriqueAction, { foreignKey: 'action_id' });
HistoriqueAction.belongsTo(Utilisateur, { foreignKey: 'utilisateur_id' });
HistoriqueAction.belongsTo(Action, { foreignKey: 'action_id' });

module.exports = HistoriqueAction;
