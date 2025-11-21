const { expect } = require("chai");
const request = require("supertest");
const server = require("../expressApp");

describe("api sequence testing", function () {
  describe("GET / first - NO promise", function () {
    it("COMMON ERROR", async function () {
      const res = await request(server).get("/").expect(200);
      expect(res.body).to.equal("hello world");
    });
  });
  describe("GET / first - promise - without resolve", function () {
    it("TIMEOUT ERROR'", async function () {
      return new Promise(async (resolve) => {
        const res = await request(server).get("/").expect(200);
        expect(res.body).to.equal("hello world");
      });
    });
  });
});
