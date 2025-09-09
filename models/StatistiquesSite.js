const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/database');

class StatistiquesSite extends Model {}

StatistiquesSite.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nbreVisiteurs: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  taux_de_conversion: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  pages_vues: { 
    type: DataTypes.STRING,
    allowNull: false,
  },
  id_eve: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Evenements', 
      key: 'id_eve',
    },
  },
  utilisateur: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Utilisateur', 
      key: 'id',
    },
  },
  transaction: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Transactions', 
      key: 'id',
    },
  },
  actualite: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Actualite', 
      key: 'id',
    },
  },
  livre: {
    type: DataTypes.INTEGER,
    references: {
      model: 'Livre', 
      key: 'id_livre',
    },
  },
}, {
  sequelize,
  modelName: 'StatistiquesSite',
  tableName: 'statistiquessite',
  timestamps: true, // Activer les timestamps automatiques
  freezeTableName: true, // Ne pas renommer la table
});

// Définir les associations
StatistiquesSite.associate = (models) => {
  StatistiquesSite.belongsTo(models.Evenement, {
    foreignKey: 'id_eve',
    as: 'evenement',
  });
  StatistiquesSite.belongsTo(models.Utilisateur, {
    foreignKey: 'utilisateur',
    as: 'utilisateur_ass',
  });
  StatistiquesSite.belongsTo(models.Transaction, {
    foreignKey: 'transaction',
    as: 'transaction_ass',
  });
  StatistiquesSite.belongsTo(models.Actualite, {
    foreignKey: 'actualite',
    as: 'actualite_ass',
  });
  StatistiquesSite.belongsTo(models.Livre, {
    foreignKey: 'livre',
    as: 'livre_ass',
  });
};

module.exports = StatistiquesSite;
