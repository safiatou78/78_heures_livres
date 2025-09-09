const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // Assurez-vous d'avoir une instance de sequelize

class AbonnementAuteur extends Model {}

AbonnementAuteur.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_auteur: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Auteur', // Assurez-vous que la table des auteurs existe
        key: 'id_auteur',
      },
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    utilisateur: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Utilisateur', // Assurez-vous que la table des utilisateurs existe
        key: 'id',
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
    date_modif: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'AbonnementAuteur',
    tableName: 'abonnementAuteur',
    timestamps: true, 
  }
);

module.exports = AbonnementAuteur;
