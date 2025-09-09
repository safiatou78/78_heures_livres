const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const Actualite = require('./Actualite');
const Utilisateur = require('./Utilisateur');

class InteractionActualite extends Model {}

InteractionActualite.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  contenu: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  date_interaction: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  utilisateur: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Utilisateur,
      key: 'id',
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  },
  actu_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Actualite,
      key: 'id',
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  },
  date_modif: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'InteractionActualite',
  tableName: 'InteractionActualite',
  timestamps: false,
  freezeTableName: true, // Empêche l'ajout automatique du "s" au nom de la table
});

// Définir les associations
InteractionActualite.belongsTo(Utilisateur, { foreignKey: 'utilisateur', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
InteractionActualite.belongsTo(Actualite, { foreignKey: 'actu_id', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

module.exports = InteractionActualite;
