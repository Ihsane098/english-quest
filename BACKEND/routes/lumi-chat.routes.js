const express = require("express");

const { replyToLumi } = require("../controllers/lumi-chat.controller");
const { lumiChatLimiter } = require("../middleware/rate-limit.middleware");
const authenticate = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");

const router = express.Router();

// En mode production, exiger une session JWT enfant.
// Le mode sans authentification est reserve a la demonstration locale.
if (process.env.LUMI_CHAT_REQUIRE_AUTH === "true") {
    router.use(authenticate, authorizeRoles("child"));
}

router.post("/", lumiChatLimiter, replyToLumi);

module.exports = router;
