
const express = require("express");

const {
    createChild,
    getChildren,
    loginChild,
    createChildSession
} = require("../controllers/children.controller");

const authenticate = require("../middleware/auth.middleware");

const authorizeRoles = require("../middleware/role.middleware");

const router = express.Router();

// Creation d'un profil enfant par le parent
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

// Connexion de l'enfant par pseudonyme et PIN
router.post(
    "/login",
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
