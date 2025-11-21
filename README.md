# HELLO THERE
This is a little api example with:
- mysqlite
- sequelize
- javascript
- mocka
- chai
- supertest

## What can I found here?
Basically this api example has an interaction between sequelize through `GET`,`POST`,`PUT` and `DELETE` endpoints to submit "User" on a BD hosted by `mysqlite`, and also you will find `GET` and `POST` endpoints as example to look how parameters and body comes from request.

### Root examples
- `GET root -> '/'` 
  - to show you how `req.query` works
- `POST root -> '/'` 
  - to show you how `req.body` works
<br>

### Endpoint examples

- `GET users -> '/user'` 
  - to return all users that you add using `PUT`
- `GET user -> '/user/:id'` 
  - to return user that you add using `PUT` with an specific `id`
- `POST users -> '/user/:id'` 
  - to modify users that you add using `PUT` using `req.body` and `id` coming from `req.query` 
- `PUT users -> '/user'` 
  - to add users using `req.body` using `req.body`
- `DELETE users -> '/user/:id'` 
  - to delete an user using `id` coming from `req.query` 

### Postman Collection
If you like postman enviroment you will find a `JSON` inside `assets` folder that you can import in `Postman`

### Commands NPM
You will able to run the next commands
- `npm run start`
  - deploy an express server on `3000` port
- `npm run test`
  - to test the next sequence
    - create 3 users
    - return all users; must be 3
    - modify 1
    - check user modification and must be as expected
    - delete first one 
    - return all users; must be 2
- `npm run test:error`
  - this test will show you a `timeout`, it is happening when you use a `Promise` inside a test. this kick off me in a technical interview because I never saw this before, also I left you inside this test a common error `without timeout`
  

### NPM RUN TEST
```
start with sequence on readme
--- as first we check empty users ---
Executing (default): SELECT `id`, `name`, `age`, `createdAt`, `updatedAt` FROM `UserBoards` AS `UserBoards`;
|RESPONSE| array length: 0
--- create 3 users ---
Executing (default): INSERT INTO `UserBoards` (`id`,`name`,`age`,`createdAt`,`updatedAt`) VALUES (NULL,$1,$2,$3,$4);
|RESPONSE| Created user: {"id":1,"name":"User1","age":21,"updatedAt":"2025-11-20T23:57:01.910Z","createdAt":"2025-11-20T23:57:01.910Z"}
Executing (default): INSERT INTO `UserBoards` (`id`,`name`,`age`,`createdAt`,`updatedAt`) VALUES (NULL,$1,$2,$3,$4);
|RESPONSE| Created user: {"id":2,"name":"User2","age":22,"updatedAt":"2025-11-20T23:57:01.919Z","createdAt":"2025-11-20T23:57:01.919Z"}
Executing (default): INSERT INTO `UserBoards` (`id`,`name`,`age`,`createdAt`,`updatedAt`) VALUES (NULL,$1,$2,$3,$4);
|RESPONSE| Created user: {"id":3,"name":"User3","age":23,"updatedAt":"2025-11-20T23:57:01.923Z","createdAt":"2025-11-20T23:57:01.923Z"}
--- now we should have 3 users ---
Executing (default): SELECT `id`, `name`, `age`, `createdAt`, `updatedAt` FROM `UserBoards` AS `UserBoards`;
|RESPONSE| array length: 3
--- modify user with id 2 ---
Executing (default): SELECT `id`, `name`, `age`, `createdAt`, `updatedAt` FROM `UserBoards` AS `UserBoards` WHERE `UserBoards`.`id` = '2';
Executing (default): UPDATE `UserBoards` SET `name`=$1,`age`=$2,`updatedAt`=$3 WHERE `id` = $4
Executing (default): SELECT `id`, `name`, `age`, `createdAt`, `updatedAt` FROM `UserBoards` AS `UserBoards` WHERE `UserBoards`.`id` = '2';
|RESPONSE| Updated user: {"id":2,"name":"UpdatedUser2","age":50,"createdAt":"2025-11-20T23:57:01.919Z","updatedAt":"2025-11-20T23:57:01.939Z"}
--- delete user with id 1 ---
Executing (default): SELECT `id`, `name`, `age`, `createdAt`, `updatedAt` FROM `UserBoards` AS `UserBoards` WHERE `UserBoards`.`id` = '1';
Executing (default): DELETE FROM `UserBoards` WHERE `id` = '1'
--- now we should have 2 users ---
Executing (default): SELECT `id`, `name`, `age`, `createdAt`, `updatedAt` FROM `UserBoards` AS `UserBoards`;
|RESPONSE| array length: 2
```


### NPM RUN TEST:ERROR
- a common error on mocha
```
1) api sequence testing
       GET / first - NO promise
         COMMON ERROR:

      AssertionError: expected 'GET hello world query:{}' to equal 'hello world'
      + expected - actual

      -GET hello world query:{}
      +hello world

      at Context.<anonymous> (test\testingErrorSequence.js:9:27)
      at process.processTicksAndRejections (node:internal/process/task_queues:95:5)
```
- if you got timeout is because in the test you have a promise.
```
  2) api sequence testing
       GET / first - promise - without resolve
         TIMEOUT ERROR':
     Error: Timeout of 2000ms exceeded. For async tests and hooks, ensure "done()" is called; if returning a Promise, ensure it resolves. (I:\Desarrollo\Training\ExpressServer\test\testingErrorSequence.js)
      at listOnTimeout (node:internal/timers:569:17)
      at process.processTimers (node:internal/timers:512:7)
```