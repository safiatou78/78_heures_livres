module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('ActualiteAuteur', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      id_actu: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Actualite', // Référence à la table Actualites
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      id_auteur: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Auteur', // Référence à la table Auteurs
          key: 'id_auteur',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      date_interaction: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      date_modif: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('ActualiteAuteur');
  },
};
