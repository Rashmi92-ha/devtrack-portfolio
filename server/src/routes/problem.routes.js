const express = require("express");
const router = express.Router();

const problemController = require("../controllers/problem.controller");

// Create a new coding problem
router.post("/", problemController.createProblem);

// Get all coding problems
router.get("/", problemController.getAllProblems);

// Get a coding problem by ID
router.get("/:id", problemController.getProblemById);

// update a coding problem by ID
router.put("/:id", problemController.updateProblem);

// Delete a coding problem by ID
router.delete("/:id", problemController.deleteProblem);

module.exports = router;
