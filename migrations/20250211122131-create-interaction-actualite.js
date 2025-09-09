module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("InteractionActualite", {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      contenu: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      date_interaction: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
      utilisateur: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Utilisateur',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      actu_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Actualite',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
    
      date_modif: {
        type: Sequelize.DATE,
        allowNull: true,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("InteractionActualite");
  }
};
