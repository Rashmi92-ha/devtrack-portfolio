require("./setup");

const request = require("supertest");
const app = require("../src/app");
const User = require("../src/models/User");

describe("Admin Authorization API", () => {
  let userToken;
  let adminToken;

  beforeAll(async () => {
    // Register admin through the API
    const adminRegistration = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Admin User",
        email: "admin@example.com",
        password: "SecurePass123",
      });

    // Promote the registered user to admin
    await User.findOneAndUpdate(
      { email: "admin@example.com" },
      { role: "admin" },
    );

    // Login as admin
    const adminLogin = await request(app).post("/api/auth/login").send({
      email: "admin@example.com",
      password: "SecurePass123",
    });

    expect(adminRegistration.status).toBe(201);
    expect(adminLogin.status).toBe(200);

    adminToken = adminLogin.body.data.accessToken;
  });

  test("should reject access without an access token", async () => {
    const response = await request(app).get("/api/admin/stats");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
  });

  test("should reject normal users from accessing admin stats", async () => {
    // Register normal user
    const registration = await request(app).post("/api/auth/register").send({
      name: "Normal User",
      email: "normaluser@example.com",
      password: "SecurePass123",
    });

    expect(registration.status).toBe(201);

    // Login as normal user
    const login = await request(app).post("/api/auth/login").send({
      email: "normaluser@example.com",
      password: "SecurePass123",
    });

    expect(login.status).toBe(200);

    userToken = login.body.data.accessToken;

    // Try accessing admin stats
    const response = await request(app)
      .get("/api/admin/stats")
      .set("Authorization", `Bearer ${userToken}`);

    expect(response.status).toBe(403);
    expect(response.body.success).toBe(false);
  });

  test("should allow admin users to access admin stats", async () => {
    const response = await request(app)
      .get("/api/admin/stats")
      .set("Authorization", `Bearer ${adminToken}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  describe("GET /api/admin/users", () => {
    test("should fetch all users successfully", async () => {
      const response = await request(app)
        .get("/api/admin/users")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    test("should search users by name or email", async () => {
      const response = await request(app)
        .get("/api/admin/users?search=Normal")
        .set("Authorization", `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
      expect(
        response.body.data.some((user) => user.name.includes("Normal")),
      ).toBe(true);
    });
  });

  describe("PATCH /api/admin/users/:id/role", () => {
    test("should promote a normal user to admin", async () => {
      const user = await User.findOne({
        email: "normaluser@example.com",
      });

      const response = await request(app)
        .patch(`/api/admin/users/${user._id}/role`)
        .set("Authorization", `Bearer ${adminToken}`)
        .send({ role: "admin" });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.role).toBe("admin");
    });
  });
  test("should reject an invalid role", async () => {
    const user = await User.findOne({
      email: "normaluser@example.com",
    });

    const response = await request(app)
      .patch(`/api/admin/users/${user._id}/role`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ role: "superadmin" });

    expect(response.status).toBe(400);
  });

  test("should reject an invalid user ID", async () => {
    const response = await request(app)
      .patch("/api/admin/users/invalid-id/role")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ role: "admin" });

    expect(response.status).toBe(400);
  });

  test("should prevent admins from changing their own role", async () => {
    const admin = await User.findOne({
      email: "admin@example.com",
    });

    const response = await request(app)
      .patch(`/api/admin/users/${admin._id}/role`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ role: "user" });

    expect(response.status).toBe(403);
  });
});
