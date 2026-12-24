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

// Get all users
router.get("/users", protect, authorizeAdmin, adminController.getAllUsers);

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get all users
 *     description: Retrieves all registered users. Supports searching by name or email.
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search users by name or email
 *     responses:
 *       200:
 *         description: Users fetched successfully
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Admin privileges required
 *
 * /api/admin/users/{id}/role:
 *   patch:
 *     summary: Update user role
 *     description: Promotes or demotes a user. Admins cannot change their own role or demote the last admin.
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - role
 *             properties:
 *               role:
 *                 type: string
 *                 enum: [user, admin]
 *                 example: admin
 *     responses:
 *       200:
 *         description: User role updated successfully
 *       400:
 *         description: Invalid user ID, role, or last admin demotion
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Admin privileges required or self-role change attempted
 *       404:
 *         description: User not found
 */

// Update user role
router.patch(
  "/users/:id/role",
  protect,
  authorizeAdmin,
  adminController.updateUserRole,
);

module.exports = router;
