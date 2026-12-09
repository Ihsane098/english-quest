const express = require("express");

const { replyToLumi } = require("../controllers/lumi-chat.controller");
const { lumiChatLimiter } = require("../middleware/rate-limit.middleware");

const router = express.Router();

// Route de prototype pour la demo locale.
// Avant une mise en production publique, proteger cette route par
// authenticate + authorizeRoles("child") et limiter CORS aux origines autorisees.
router.post("/", lumiChatLimiter, replyToLumi);

module.exports = router;
