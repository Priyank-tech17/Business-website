const express = require("express");

const router = express.Router();

const { createInquiry } = require("../controller/inquiry");

router.post("/inquiry", createInquiry);

module.exports = router;