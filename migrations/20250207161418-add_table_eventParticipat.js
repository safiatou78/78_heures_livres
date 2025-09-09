module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('EvenementParticipants', {
      utilisateur_id: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      evenement_id: {
        type: Sequelize.INTEGER,  // Utiliser le même type que pour 'id_eve' dans la table Evenements
        allowNull: false
      },
      date_ajout: {
        type: Sequelize.DATE,
        allowNull: true,
        defaultValue: Sequelize.NOW
      },
      date_modif: {
        type: Sequelize.DATE,
        allowNull: true
      }
    });

    // Ajouter les clés étrangères
    await queryInterface.addConstraint('EvenementParticipants', {
      fields: ['utilisateur_id'],
      type: 'foreign key',
      name: 'evenementparticipants_utilisateur_id_fk',
      references: {
        table: 'utilisateur',
        field: 'id'
      },
      onDelete: 'CASCADE',  // Ou une autre action si nécessaire
      onUpdate: 'CASCADE'
    });

    await queryInterface.addConstraint('EvenementParticipants', {
      fields: ['evenement_id'],
      type: 'foreign key',
      name: 'evenementparticipants_evenement_id_fk',
      references: {
        table: 'Evenements',
        field: 'id_eve'
      },
      onDelete: 'CASCADE',  // Ou une autre action si nécessaire
      onUpdate: 'CASCADE'
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('EvenementParticipants');
  }
};
