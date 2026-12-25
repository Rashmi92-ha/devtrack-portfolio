require("./setup");

const request = require("supertest");
const app = require("../src/app");

describe("Authentication API", () => {
  describe("POST /api/auth/register", () => {
    test("should register a new user successfully", async () => {
      const response = await request(app).post("/api/auth/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "SecurePass123",
      });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.user.email).toBe("test@example.com");
    });

    test("should reject registration with an existing email", async () => {
      const response = await request(app).post("/api/auth/register").send({
        name: "Another User",
        email: "test@example.com",
        password: "SecurePass123",
      });

      expect(response.status).toBe(409);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe("Email already registered");
    });

    describe("POST /api/auth/login", () => {
      test("should login successfully with valid credentials", async () => {
        const response = await request(app).post("/api/auth/login").send({
          email: "test@example.com",
          password: "SecurePass123",
        });

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.accessToken).toBeDefined();
        expect(response.body.data.user.email).toBe("test@example.com");
        expect(response.headers["set-cookie"]).toBeDefined();
      });
      test("should reject login with an incorrect password", async () => {
        const response = await request(app).post("/api/auth/login").send({
          email: "test@example.com",
          password: "WrongPassword123",
        });

        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Invalid email or password");
      });
    });

    describe("POST /api/auth/refresh", () => {
      test("should reject refresh when refresh token is missing", async () => {
        const response = await request(app).post("/api/auth/refresh");

        expect(response.status).toBe(401);
        expect(response.body.success).toBe(false);
        expect(response.body.message).toBe("Refresh token is missing");
      });
      test("should rotate refresh token successfully", async () => {
        const agent = request.agent(app);

        // Login and obtain refresh-token cookie
        const loginResponse = await agent.post("/api/auth/login").send({
          email: "test@example.com",
          password: "SecurePass123",
        });

        expect(loginResponse.status).toBe(200);

        const oldRefreshCookie = loginResponse.headers["set-cookie"][0];

        // Refresh access token
        const refreshResponse = await agent.post("/api/auth/refresh");

        expect(refreshResponse.status).toBe(200);
        expect(refreshResponse.body.success).toBe(true);
        expect(refreshResponse.body.data.accessToken).toBeDefined();

        const newRefreshCookie = refreshResponse.headers["set-cookie"][0];

        expect(newRefreshCookie).toBeDefined();
        expect(newRefreshCookie).not.toBe(oldRefreshCookie);
      });
    });

    describe("POST /api/auth/logout", () => {
      test("should logout successfully and clear refresh token cookie", async () => {
        const agent = request.agent(app);

        await agent.post("/api/auth/login").send({
          email: "test@example.com",
          password: "SecurePass123",
        });

        const response = await agent.post("/api/auth/logout");

        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Logout successful");

        expect(response.headers["set-cookie"]).toBeDefined();
        expect(response.headers["set-cookie"][0]).toContain("refreshToken=");
        expect(response.headers["set-cookie"][0]).toMatch(/expires=/i);
      });
    });
  });
});
