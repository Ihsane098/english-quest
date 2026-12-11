const express = require("express");
const authenticate = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");
const { getCatalog, getMyProgress, getChildProgress } =
    require("../controllers/learning.controller");

const { getPreferences, savePreferences } = require("../controllers/profile.controller");
const router = express.Router();
router.get("/preferences", authenticate, authorizeRoles("child"), getPreferences);
router.patch("/preferences", authenticate, authorizeRoles("child"), savePreferences);
router.get("/catalog", authenticate, authorizeRoles("child"), getCatalog);
router.get("/progress", authenticate, authorizeRoles("child"), getMyProgress);
router.get("/children/:id/progress", authenticate, authorizeRoles("parent"), getChildProgress);
module.exports = router;
