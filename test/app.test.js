const chai = require("chai");
const chaiHttp = require("chai-http");
const expect = chai.expect;

chai.use(chaiHttp);

const app = require("../index");
const { add } = require("../utils/calc");

describe("SIT725 Week 6 Testing", () => {
   
  // ---------------- API TESTS ----------------
  describe("REST API Endpoint Tests (/api/add)", () => {

    it("should return correct sum for valid numbers", (done) => {
      chai.request(app)
        .get("/api/add?a=5&b=3")
        .end((err, res) => {
          expect(res).to.have.status(200);
          expect(res.body.result).to.equal(8);
          done();
        });
    });

    it("should return 400 for invalid input", (done) => {
      chai.request(app)
        .get("/api/add?a=hello&b=3")
        .end((err, res) => {
          expect(res).to.have.status(400);
          expect(res.body.message).to.equal("Invalid input");
          done();
        });
    });

  });

  // ---------------- FUNCTION TESTS ----------------
  describe("Calculation Function Tests (add function)", () => {

    it("should correctly add two numbers", () => {
      expect(add(10, 20)).to.equal(30);
    });

    it("should throw error when inputs are not numbers", () => {
      expect(() => add("10", 20)).to.throw("Inputs must be numbers");
    });

  });

});
