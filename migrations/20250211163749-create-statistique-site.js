module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('statistiquesSite', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nbreVisiteurs: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      taux_de_conversion: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },
      date: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW,
      },
      pages_vues:{
        type: Sequelize.STRING,
        allowNull: false,
      },
      id_eve: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Evenements', 
          key: 'id_eve',
        },
      },
      utilisateur: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Utilisateur', 
          key: 'id',
        },
      },
      transaction: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Transactions', 
          key: 'id',
        },
      },
      actualite: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Actualite', 
          key: 'id',
        },
      },
      livre: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Livre', 
          key: 'id_livre',
        },
      },
      date_modif: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW,
      },
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('statistiquesSite');
  }
};
