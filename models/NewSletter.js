const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');
const Utilisateur = require('./Utilisateur');
const Actualite = require('./Actualite');

class Newsletter extends Model {}

Newsletter.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  email_utilisateur: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isEmail: true, // Valider le format de l'email
    },
  },
  date_abonnement: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  fin_abonnement: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  statut: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'actif', // Par défaut, l'abonnement est actif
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
  id_actu: {
    type: DataTypes.INTEGER,
    allowNull: true, // Ce champ peut être null s'il n'est pas associé à une actualité
    references: {
      model: Actualite,
      key: 'id',
    },
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  },
  date_ajout: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  date_modif: {
    type: DataTypes.DATE,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'Newsletter',
  tableName: 'Newsletters',
  timestamps: false,
  freezeTableName: true, // Empêche l'ajout automatique du "s" au nom de la table
});

// Définir l'association entre Newsletter et Utilisateur
Newsletter.belongsTo(Utilisateur, { foreignKey: 'utilisateur', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

// Définir l'association entre Newsletter et Actualite (facultatif)
Newsletter.belongsTo(Actualite, { foreignKey: 'id_actu', onDelete: 'CASCADE', onUpdate: 'CASCADE' });

module.exports = Newsletter;
