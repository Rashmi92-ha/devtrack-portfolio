const express = require("express");
const cors = require("cors");

const problemRoutes = require("./routes/problem.routes");
const projectRoutes = require("./routes/project.routes");
const errorHandler = require("./middleware/error.middleware");
const authRoutes = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");

const app = express();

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

// Routes
app.use("/api/problems", problemRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/auth", authRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DevTrack API is running successfully!",
  });
});

// Global error handler (must be after routes)
app.use(errorHandler);

module.exports = app;
