const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database.js');
const Utilisateur = require('./Utilisateur');
const Action = require('./t_action.js');  // Assurez-vous que le chemin est correct

class UtilisateurAction extends Model {}

UtilisateurAction.init({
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
  active: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  date_assignation: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  date_desactivation: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'UtilisateurAction',
  tableName: 'utilisateuraction',
  timestamps: false,
  freezeTableName: true,
});

// Relation Many-to-Many
Utilisateur.belongsToMany(Action, { through: UtilisateurAction, foreignKey: 'utilisateur_id' });
Action.belongsToMany(Utilisateur, { through: UtilisateurAction, foreignKey: 'action_id' });

module.exports = UtilisateurAction;
