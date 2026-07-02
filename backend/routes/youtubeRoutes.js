const express = require("express");
const router = express.Router();

const {
  searchVideos,
} = require("../controller/youtubeController");

router.get("/search", searchVideos);

module.exports = router;