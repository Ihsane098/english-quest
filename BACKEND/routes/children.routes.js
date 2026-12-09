
const express = require("express");

// Importation des controleurs
const {
    createChild,
    getChildren,
    loginChild,
    createChildSession
} = require("../controllers/children.controller");

// Importation des middlewares
const authenticate =
    require("../middleware/auth.middleware");

const authorizeRoles =
    require("../middleware/role.middleware");

const {
    childLoginLimiter
} = require("../middleware/rate-limit.middleware");

const router = express.Router();

// Creation d'un profil enfant
router.post(
    "/",
    authenticate,
    authorizeRoles("parent"),
    createChild
);

// Recuperation des enfants du parent
router.get(
    "/",
    authenticate,
    authorizeRoles("parent"),
    getChildren
);

// Connexion directe de l'enfant
router.post(
    "/login",
    childLoginLimiter,
    loginChild
);

// Ouverture d'une session enfant par le parent
router.post(
    "/:id/session",
    authenticate,
    authorizeRoles("parent"),
    createChildSession
);

module.exports = router;
