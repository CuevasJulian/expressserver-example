const { Sequelize, DataTypes } = require("sequelize");

// Base de datos solo en memoria
const sequelize = new Sequelize("sqlite::memory:");

const UserBoards = sequelize.define("UserBoards", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: DataTypes.STRING,
  age: DataTypes.INTEGER,
});

sequelize.sync(); // Crea las tablas en RAM

module.exports = { UserBoards };
