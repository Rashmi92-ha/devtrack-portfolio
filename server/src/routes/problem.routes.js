const express = require("express");
const router = express.Router();

const problemController = require("../controllers/problem.controller");

// Create a new coding problem
router.post("/", problemController.createProblem);

module.exports = router;
