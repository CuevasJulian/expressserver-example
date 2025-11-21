const router = require("express").Router();
const boardsController = require("./boardsController");
// respond with "hello world" when a GET request is made to the homepage
router.get("/", (req, res) => {
  // ESTE NO TIENE BODY NI PARAMS
  // console.log({ query: req.query });
  const parameters = req.query ? JSON.stringify(req.query) : "";
  res.json(`GET hello world query:${parameters}`.trim());
});

router.post("/", (req, res) => {
  // ESTE NO TIENE PARAMS
  // console.log({ body: req.body });

  res.json(`POST hello world body:${JSON.stringify(req.body)}`);
});

router.get("/user", async (req, res) => {
  // console.log({ params: req.params });
  // console.log({ query: req.query });
  const getAllUser = await boardsController.getUserBoards();
  res.status(200).json(getAllUser);
});

router.get("/user/:id", async (req, res) => {
  // console.log({ params: req.params });
  // console.log({ query: req.query });
  if (req.params.id === undefined) {
    res.status(400).send("Bad Request: ID is required");
    return;
  }
  const getUser = await boardsController.getUserBoards(req.params.id);
  res.status(200).json(getUser);
});

router.post("/user/:id", async (req, res) => {
  // console.log({ params: req.params });
  // console.log({ body: req.body });

  const userExist = await boardsController.getUserById(req.params.id);
  if (!userExist) {
    res.status(409).json(`User with id: ${req.params.id} noExist`);
    return;
  }

  await boardsController.modifyUserById(req.params.id, req.body);

  const userUpdated = await boardsController.getUserById(req.params.id);

  res.status(200).json(userUpdated);
});

router.put("/user", async (req, res) => {
  // console.log({ params: req.params });
  // console.log({ body: req.body });
  const newUserBoard = await boardsController.createBoard({
    name: req.body.name,
    age: req.body.age,
  });

  res.status(201).json(newUserBoard);
});

router.delete("/user/:id", async (req, res) => {
  // console.log({ params: req.params });
  if (req.params.id === "2") {
    res.status(404).json(`User with id: ${req.params.id} not allow to deleted`);
    return;
  }
  const userExist = await boardsController.getUserById(req.params.id);
  if (!userExist) {
    res.status(404).json(`User with id: ${req.params.id} not found`);
    return;
  }
  await boardsController.deleteUserById(req.params.id);
  res.status(200).json(`Deleted user with id: ${req.params.id}`);
});

module.exports = router;
