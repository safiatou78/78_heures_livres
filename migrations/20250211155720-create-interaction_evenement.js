module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('interactionEvenement', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      id_eve: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Evenements', 
          key: 'id_eve'
        },
        onUpdate: 'CASCADE', 
        onDelete: 'CASCADE', 
      
      },
      contenu: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      date_interaction: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      },
      utilisateur: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Utilisateur', 
          key: 'id'
        },
        onUpdate: 'CASCADE', 
        onDelete: 'CASCADE', 
        allowNull: false
      },
      date_modif: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('interactionEvenement');
  }
};
