const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../src/app");

describe("Health Check API", () => {
  const originalReadyState = mongoose.connection.readyState;

  afterEach(() => {
    mongoose.connection.readyState = originalReadyState;
  });

  test("GET /api/health should return 503 when database is disconnected", async () => {
    mongoose.connection.readyState = 0;

    const response = await request(app).get("/api/health");

    expect(response.status).toBe(503);
    expect(response.body.success).toBe(false);
    expect(response.body.services.api).toBe("running");
    expect(response.body.services.database).toBe("disconnected");
  });

  test("GET /api/health should return 200 when database is connected", async () => {
    mongoose.connection.readyState = 1;

    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.services.api).toBe("running");
    expect(response.body.services.database).toBe("connected");
  });
});
