const express = require("express");
const router = express.Router();

const problemController = require("../controllers/problem.controller");

// Create a new coding problem
router.post("/", problemController.createProblem);

// Get all coding problems
router.get("/", problemController.getAllProblems);

// Get a coding problem by ID
router.get("/:id", problemController.getProblemById);

module.exports = router;
