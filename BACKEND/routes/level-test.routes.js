
const express = require("express");

const {
    getQuestions,
    evaluateLevelTest
} = require("../controllers/level-test.controller");

const authenticate =
    require("../middleware/auth.middleware");

const authorizeRoles =
    require("../middleware/role.middleware");

const router = express.Router();

// Recuperation des questions
router.get(
    "/questions",
    authenticate,
    authorizeRoles("child"),
    getQuestions
);

// Evaluation du niveau par IA
router.post(
    "/evaluate",
    authenticate,
    authorizeRoles("child"),
    evaluateLevelTest
);

module.exports = router;
