const problemRoutes = require("./routes/problem.routes");

const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Problem routes
app.use("/api/problems", problemRoutes);

// Health check API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DevTrack API is running successfully!",
  });
});

module.exports = app;
