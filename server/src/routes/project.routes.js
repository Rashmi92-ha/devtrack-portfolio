const express = require("express");
const router = express.Router();

const projectController = require("../controllers/project.controller");
const { protect } = require("../middleware/auth.middleware");

/**
 * @swagger
 * tags:
 *   name: Projects
 *   description: Project management and portfolio management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ProjectInput:
 *       type: object
 *       required:
 *         - name
 *         - description
 *         - technologies
 *         - category
 *       properties:
 *         name:
 *           type: string
 *           example: DevTrack
 *         description:
 *           type: string
 *           example: A developer portfolio and coding tracker
 *         technologies:
 *           type: array
 *           items:
 *             type: string
 *           example: [React, Node.js, MongoDB, Tailwind CSS]
 *         category:
 *           type: string
 *           enum: [Frontend, Backend, Full Stack, AI/ML, Other]
 *           example: Full Stack
 *         status:
 *           type: string
 *           enum: [Planning, In Progress, Completed]
 *           default: Planning
 *         githubUrl:
 *           type: string
 *           example: https://github.com/username/devtrack
 *         liveUrl:
 *           type: string
 *           example: https://devtrack.example.com
 *         imageUrl:
 *           type: string
 *           example: https://example.com/project-image.png
 *         isFeatured:
 *           type: boolean
 *           default: false
 *         showInPortfolio:
 *           type: boolean
 *           default: false
 *
 *     Project:
 *       allOf:
 *         - $ref: '#/components/schemas/ProjectInput'
 *         - type: object
 *           properties:
 *             _id:
 *               type: string
 *               example: 65f123456789abcdef123456
 *             createdAt:
 *               type: string
 *               format: date-time
 *             updatedAt:
 *               type: string
 *               format: date-time
 *
 *     ProjectResponse:
 *       allOf:
 *         - $ref: '#/components/schemas/SuccessResponse'
 *         - type: object
 *           properties:
 *             data:
 *               $ref: '#/components/schemas/Project'
 *
 *     ProjectListResponse:
 *       allOf:
 *         - $ref: '#/components/schemas/SuccessResponse'
 *         - type: object
 *           properties:
 *             count:
 *               type: integer
 *               example: 2
 *             data:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Project'
 *
 * /api/projects:
 *   post:
 *     summary: Create a new project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProjectInput'
 *     responses:
 *       201:
 *         description: Project created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProjectResponse'
 *       400:
 *         description: Validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   get:
 *     summary: Get all projects
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Projects fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProjectListResponse'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 * /api/projects/{id}:
 *   get:
 *     summary: Get a project by ID
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID
 *     responses:
 *       200:
 *         description: Project fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProjectResponse'
 *       400:
 *         description: Invalid project ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Project not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   put:
 *     summary: Update a project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               technologies:
 *                 type: array
 *                 items:
 *                   type: string
 *               category:
 *                 type: string
 *                 enum: [Frontend, Backend, Full Stack, AI/ML, Other]
 *               status:
 *                 type: string
 *                 enum: [Planning, In Progress, Completed]
 *               githubUrl:
 *                 type: string
 *               liveUrl:
 *                 type: string
 *               imageUrl:
 *                 type: string
 *               isFeatured:
 *                 type: boolean
 *               showInPortfolio:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Project updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProjectResponse'
 *       400:
 *         description: Invalid request or no valid fields provided
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Project not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *   delete:
 *     summary: Delete a project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID
 *     responses:
 *       200:
 *         description: Project deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProjectResponse'
 *       400:
 *         description: Invalid project ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       404:
 *         description: Project not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

// Create a new project
router.post("/", protect, projectController.createProject);

// Get all projects
router.get("/", protect, projectController.getAllProjects);

// Get a project by ID
router.get("/:id", protect, projectController.getProjectById);

// Update a project by ID
router.put("/:id", protect, projectController.updateProject);

// Delete a project
router.delete("/:id", protect, projectController.deleteProject);

module.exports = router;
