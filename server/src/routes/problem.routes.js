const express = require("express");
const router = express.Router();

const problemController = require("../controllers/problem.controller");
const { protect } = require("../middleware/auth.middleware");

/**
 * @swagger
 * tags:
 *   name: Problems
 *   description: Coding problem tracking and management
 *
 * components:
 *   schemas:
 *     Problem:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *         title:
 *           type: string
 *           example: Two Sum
 *         platform:
 *           type: string
 *           enum: [LeetCode, HackerRank, CodeChef, Other]
 *         difficulty:
 *           type: string
 *           enum: [Easy, Medium, Hard]
 *         topic:
 *           type: string
 *           example: Arrays
 *         status:
 *           type: string
 *           enum: [To Do, In Progress, Solved]
 *         problemUrl:
 *           type: string
 *         notes:
 *           type: string
 *         solvedAt:
 *           type: string
 *           format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *
 *     ProblemInput:
 *       type: object
 *       required:
 *         - title
 *         - platform
 *         - difficulty
 *         - topic
 *       properties:
 *         title:
 *           type: string
 *           example: Two Sum
 *         platform:
 *           type: string
 *           enum: [LeetCode, HackerRank, CodeChef, Other]
 *         difficulty:
 *           type: string
 *           enum: [Easy, Medium, Hard]
 *         topic:
 *           type: string
 *           example: Arrays
 *         status:
 *           type: string
 *           enum: [To Do, In Progress, Solved]
 *           default: To Do
 *         problemUrl:
 *           type: string
 *         notes:
 *           type: string
 *         solvedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/problems:
 *   post:
 *     summary: Create a coding problem
 *     tags: [Problems]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProblemInput'
 *     responses:
 *       201:
 *         description: Problem created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Problem'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   get:
 *     summary: Get all coding problems
 *     tags: [Problems]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Problems fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Problem'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /api/problems/{id}:
 *   get:
 *     summary: Get a coding problem by ID
 *     tags: [Problems]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Problem fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Problem'
 *       404:
 *         description: Problem not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   put:
 *     summary: Update a coding problem
 *     tags: [Problems]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               platform:
 *                 type: string
 *                 enum: [LeetCode, HackerRank, CodeChef, Other]
 *               difficulty:
 *                 type: string
 *                 enum: [Easy, Medium, Hard]
 *               topic:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [To Do, In Progress, Solved]
 *               problemUrl:
 *                 type: string
 *               notes:
 *                 type: string
 *               solvedAt:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Problem updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Problem'
 *       400:
 *         description: No valid fields provided for update
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Problem not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   delete:
 *     summary: Delete a coding problem
 *     tags: [Problems]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Problem deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Problem'
 *       404:
 *         description: Problem not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

router.post("/", protect, problemController.createProblem);
router.get("/", protect, problemController.getAllProblems);
router.get("/:id", protect, problemController.getProblemById);
router.put("/:id", protect, problemController.updateProblem);
router.delete("/:id", protect, problemController.deleteProblem);

module.exports = router;
