const { expect } = require("chai");
const request = require("supertest");
const server = require("../expressApp");

describe("api sequence testing", function () {
  describe("Checking first examples GET / POST", function () {
    it("checking get example: query params", async function () {
      const queryParams = "?name=John&age=30";
      const res = await request(server)
        .get("/" + queryParams)
        .expect(200);
      console.log(`--- response GET ---`);
      console.log(res.body);
      expect(res.body).to.equal(
        `GET hello world query:${JSON.stringify({
          name: "John",
          age: "30",
        })}`.trim()
      );
    });
    it("checking post example: body", async function () {
      const res = await request(server)
        .post("/")
        .send({ name: "John", age: 30 })
        .expect(200);
      console.log(`--- response POST ---`);
      console.log(res.body);
      expect(res.body).to.equal(
        `POST hello world body:${JSON.stringify({
          name: "John",
          age: 30,
        })}`.trim()
      );
    });
  });
  describe("start with sequence on readme", () => {
    it("sequence", async function () {
      console.log("--- as first we check empty users ---");
      const usersArray = (await request(server).get("/user")).body;
      console.log(`|RESPONSE| array length: ${usersArray.length}`);
      expect(usersArray.length).to.be.equal(0);

      console.log("--- create 3 users ---");
      for (let i = 1; i <= 3; i++) {
        const newUser = { name: `User${i}`, age: 20 + i };
        const createdUser = (await request(server).put("/user").send(newUser))
          .body;
        console.log(`|RESPONSE| Created user: ${JSON.stringify(createdUser)}`);
        expect(createdUser.name).to.equal(newUser.name);
        expect(createdUser.age).to.equal(newUser.age);
      }

      console.log("--- now we should have 3 users ---");
      const usersAfterCreate = (await request(server).get("/user")).body;
      console.log(`|RESPONSE| array length: ${usersAfterCreate.length}`);
      expect(usersAfterCreate.length).to.be.equal(3);

      console.log("--- modify user with id 2 ---");
      const modifiedData = { name: "UpdatedUser2", age: 50 };
      const updatedUser = (
        await request(server).post("/user/2").send(modifiedData)
      ).body;
      console.log(`|RESPONSE| Updated user: ${JSON.stringify(updatedUser)}`);
      expect(updatedUser.name).to.equal(modifiedData.name);
      expect(updatedUser.age).to.equal(modifiedData.age);

      console.log("--- delete user with id 1 ---");
      await request(server).delete("/user/1").expect(200);

      console.log("--- now we should have 2 users ---");
      const usersAfterDelete = (await request(server).get("/user")).body;
      console.log(`|RESPONSE| array length: ${usersAfterDelete.length}`);
      expect(usersAfterDelete.length).to.be.equal(2);
    });
  });
});
