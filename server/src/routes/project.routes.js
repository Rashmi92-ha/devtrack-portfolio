const express = require("express");
const router = express.Router();

const projectController = require("../controllers/project.controller");
const { protect } = require("../middleware/auth.middleware");

// Create a new project
router.post("/", protect, projectController.createProject);

// Get all projects
router.get("/", protect, projectController.getAllProjects);

// Get a project by ID
router.get("/:id", protect, projectController.getProjectById);

// Update a project by ID
router.put("/:id", protect, projectController.updateProject);

// Delete a project by ID
router.delete("/:id", protect, projectController.deleteProject);

module.exports = router;
