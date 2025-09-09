const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database'); 
const Livre = require('./Livre'); 
const Utilisateur = require('./Utilisateur'); 

class Transaction extends Model {}

Transaction.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  id_livre: {  // Ajout de l'attribut id_livre
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Livre,  // Référence au modèle Livre
      key: 'id_livre'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  },
  id_utilisateur: {  // Ajout de l'attribut id_utilisateur
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Utilisateur,  // Référence au modèle Utilisateur
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  },
  montant: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  statut: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'en attente',
  },
  date_transaction: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
}, {
  sequelize,
  modelName: 'Transaction',
  tableName: 'transactions',
  timestamps: false,
});

// Définir les relations avec les autres modèles
Transaction.belongsTo(Livre, {
  foreignKey: 'id_livre', 
  as: 'livre',
});

Transaction.belongsTo(Utilisateur, {
  foreignKey: 'id_utilisateur', 
  as: 'utilisateur',
});

module.exports = Transaction;
