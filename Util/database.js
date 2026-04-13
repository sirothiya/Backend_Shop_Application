const Sequelize = require("sequelize");

const sequelize = new Sequelize("shop", "root", "Shalini21#", {
  dialect: "mysql",
  host: "localhost",
});

module.exports = sequelize;