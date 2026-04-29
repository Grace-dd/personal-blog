const express = require("express");
const { streamEvents } = require("../controllers/realtimeController");

const router = express.Router();

router.get("/stream", streamEvents);

module.exports = router;
