const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('72_heures_livre', 'root', 'root', {
  host: '127.0.0.1',
  dialect: 'mysql',  // ou 'postgres', selon ta base de données
});

module.exports = sequelize;
