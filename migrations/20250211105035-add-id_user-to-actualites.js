module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('Actualite', 'id_user', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Utilisateur', // Référence à la table Utilisateur
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('Actualite', 'id_user');
  },
};
