'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('ParticipeReunion', {
      id_reunion: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Reunion',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      id_event: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Evenements',
          key: 'id_eve',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      date_ajout: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      date_modif: {
        type: Sequelize.DATE,
        allowNull: true,
       
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('ParticipeReunion');
  },
};
