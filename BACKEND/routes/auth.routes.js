
const express = require("express");

// Importation des controleurs
const {
    register,
    login
} = require("../controllers/auth.controller");

// Importation des protections
const {
    parentLoginLimiter,
    registerLimiter
} = require("../middleware/rate-limit.middleware");

const router = express.Router();

// Inscription du parent
router.post(
    "/register",
    registerLimiter,
    register
);

// Connexion du parent
router.post(
    "/login",
    parentLoginLimiter,
    login
);

module.exports = router;
