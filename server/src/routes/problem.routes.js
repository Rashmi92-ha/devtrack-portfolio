const express = require("express");
const router = express.Router();

const problemController = require("../controllers/problem.controller");
const { protect } = require("../middleware/auth.middleware");

// Create a new coding problem
router.post("/", protect, problemController.createProblem);

// Get all coding problems
router.get("/", protect, problemController.getAllProblems);

// Get a coding problem by ID
router.get("/:id", protect, problemController.getProblemById);

// Update a coding problem by ID
router.put("/:id", protect, problemController.updateProblem);

// Delete a coding problem by ID
router.delete("/:id", protect, problemController.deleteProblem);
module.exports = router;
