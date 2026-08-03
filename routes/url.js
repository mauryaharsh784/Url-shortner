const express = require("express");
const {
    handleGenerateNewShorURL,
    handleGetAnalytics,
} = require("../controllers/url");

const router = express.Router();

router.post("/", handleGenerateNewShorURL);

router.get("/analytics/:shortId", handleGetAnalytics);

module.exports = router;