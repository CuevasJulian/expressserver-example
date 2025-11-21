const { UserBoards } = require("./boards");

const createBoard = async (params) => {
  const newUserBoard = await UserBoards.create({
    name: params.name,
    age: params.age,
  });
  return newUserBoard;
};

const getUserBoards = async () => {
  const boards = await UserBoards.findAll();
  return boards;
};

const getUserById = async (id) => {
  const board = await UserBoards.findOne({ where: { id } });
  return board;
};

const deleteUserById = async (id) => {
  const result = await UserBoards.destroy({ where: { id } });
  return result;
};

const modifyUserById = async (id, params) => {
  const result = await UserBoards.update(
    { name: params.name, age: params.age },
    { where: { id } }
  );
  return result;
};

module.exports = {
  createBoard,
  getUserBoards,
  getUserById,
  deleteUserById,
  modifyUserById,
};
