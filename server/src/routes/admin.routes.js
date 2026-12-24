const express = require("express");
const router = express.Router();

const adminController = require("../controllers/admin.controller");
const { protect, authorizeAdmin } = require("../middleware/auth.middleware");

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin analytics and management
 */

/**
 * @swagger
 * /api/admin/stats:
 *   get:
 *     summary: Get admin dashboard analytics
 *     description: Retrieves platform-wide analytics. Requires an authenticated admin user.
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin analytics fetched successfully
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
 *                   example: Admin analytics fetched successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalUsers:
 *                       type: integer
 *                       example: 4
 *                     totalProblems:
 *                       type: integer
 *                       example: 2
 *                     totalProjects:
 *                       type: integer
 *                       example: 3
 *                     problemsByDifficulty:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           difficulty:
 *                             type: string
 *                             enum: [Easy, Medium, Hard]
 *                           count:
 *                             type: integer
 *                     problemsByStatus:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           status:
 *                             type: string
 *                             enum: [To Do, In Progress, Solved]
 *                           count:
 *                             type: integer
 *                     projectsByStatus:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           status:
 *                             type: string
 *                             enum: [Planning, In Progress, Completed]
 *                           count:
 *                             type: integer
 *                     userRegistrationTrends:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           year:
 *                             type: integer
 *                           month:
 *                             type: integer
 *                           count:
 *                             type: integer
 *                     projectsByCategory:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           category:
 *                             type: string
 *                             enum: [Frontend, Backend, Full Stack, AI/ML, Other]
 *                           count:
 *                             type: integer
 *       401:
 *         description: Authentication required or invalid token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       403:
 *         description: Admin privileges required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

// Get admin analytics
router.get("/stats", protect, authorizeAdmin, adminController.getAdminStats);

module.exports = router;
