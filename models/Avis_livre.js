const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");
const Livre = require("./Livre");
const Utilisateur = require("./Utilisateur");

class AvisLivre extends Model {}

AvisLivre.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    id_livre: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Livre,
            key: "id_livre",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    },
    utilisateur_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Utilisateur,
            key: "id",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    },
    note: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            min: 1,
            max: 5
        }
    },
    commentaire: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    date_interaction: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    date_modif: {
        type: DataTypes.DATE,
        allowNull: true,
       
    }
}, {
    sequelize,
    modelName: "AvisLivre",
    tableName: "avislivre", // Assurez-vous que le nom de la table est correct
    timestamps: true,       // Pour les dates de création/édition
    paranoid: true,         // Pour la suppression douce
    freezeTableName: true,  // Empêche Sequelize d'ajouter un "s" au nom de la table
});

// 🔥 Associations avec ON UPDATE CASCADE
Livre.hasMany(AvisLivre, { foreignKey: "id_livre", onDelete: "CASCADE", onUpdate: "CASCADE" });
Utilisateur.hasMany(AvisLivre, { foreignKey: "utilisateur_id", onDelete: "CASCADE", onUpdate: "CASCADE" });
AvisLivre.belongsTo(Livre, { foreignKey: "id_livre", onDelete: "CASCADE", onUpdate: "CASCADE" });
AvisLivre.belongsTo(Utilisateur, { foreignKey: "utilisateur_id", onDelete: "CASCADE", onUpdate: "CASCADE" });

module.exports = AvisLivre;
