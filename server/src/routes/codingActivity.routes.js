const express = require("express");

const {
  getCodingActivity,
} = require("../controllers/codingActivity.controller");

const router = express.Router();

router.get("/", getCodingActivity);

module.exports = router;
