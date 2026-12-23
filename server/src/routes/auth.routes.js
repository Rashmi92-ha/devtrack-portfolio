const express = require("express");
const authController = require("../controllers/auth.controller");

const router = express.Router();

// User registration
router.post("/register", authController.register);

// User login
router.post("/login", authController.login);

// Refresh access token
router.post("/refresh", authController.refresh);

router.post("/logout", authController.logout);

module.exports = router;
