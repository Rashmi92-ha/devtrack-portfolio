const express = require("express");
const cors = require("cors");

const problemRoutes = require("./routes/problem.routes");
const projectRoutes = require("./routes/project.routes");
const errorHandler = require("./middleware/error.middleware");
const authRoutes = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");
const adminRoutes = require("./routes/admin.routes");
const mongoose = require("mongoose");
const logger = require("./config/logger");
const codingActivityRoutes = require("./routes/codingActivity.routes");
const contactRoutes = require("./routes/contact.routes");

const app = express();

// Request logging middleware
app.use((req, res, next) => {
  const startTime = Date.now();

  res.on("finish", () => {
    logger.info("HTTP Request", {
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      responseTime: `${Date.now() - startTime}ms`,
    });
  });

  next();
});

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use("/api/problems", problemRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/coding-activity", codingActivityRoutes);
app.use("/api/contact", contactRoutes);

// Health check

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Check API health status
 *     description: Checks whether the DevTrack API and MongoDB database are running.
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: API and database are healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: DevTrack API is running successfully!
 *                 services:
 *                   type: object
 *                   properties:
 *                     api:
 *                       type: string
 *                       example: running
 *                     database:
 *                       type: string
 *                       example: connected
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2026-12-24T11:51:11.097Z"
 *       503:
 *         description: Database connection is unavailable
 */

// Health check
app.get("/api/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  return res.status(dbConnected ? 200 : 503).json({
    success: dbConnected,
    message: dbConnected
      ? "DevTrack API is running successfully!"
      : "Database connection is unavailable",
    services: {
      api: "running",
      database: dbConnected ? "connected" : "disconnected",
    },
    timestamp: new Date().toISOString(),
  });
});

// Global error handler (must be after routes)
app.use(errorHandler);

module.exports = app;
