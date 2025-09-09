module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('Reunion', 'id_event', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Evenements', // Assurez-vous que le nom est bien celui de la table Event
        key: 'id_eve',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('Reunion', 'id_event');
  },
};
