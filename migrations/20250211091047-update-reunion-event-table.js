module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Supprimer la colonne id_event si elle existe
    await queryInterface.removeColumn('ParticipeReunion', 'id_event');

    // Ajouter la colonne id_utilisateur
    await queryInterface.addColumn('ParticipeReunion', 'id_utilisateur', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Utilisateur',
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate :'CASCADE',
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Remettre id_event en cas de rollback
    await queryInterface.addColumn('ParticipeReunion', 'id_event', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'Evenements',
        key: 'id_eve',
      },
      onDelete: 'CASCADE',
    });

 
  },
};
