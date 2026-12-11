const express = require("express");

const {
    createStory,
    handlePractice
} = require("../controllers/lumi.controller");

const authenticate = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");
const { lumiChatLimiter } = require("../middleware/rate-limit.middleware");

const router = express.Router();

// Par défaut, les fonctionnalités IA exigent une session enfant.
// Pour une démonstration locale sans authentification, définir
// LUMI_LEARNING_REQUIRE_AUTH=false dans BACKEND/.env.
if (process.env.LUMI_LEARNING_REQUIRE_AUTH !== "false") {
    router.use(authenticate, authorizeRoles("child"));
}

router.post("/story", lumiChatLimiter, createStory);
router.post("/practice", lumiChatLimiter, handlePractice);

module.exports = router;
