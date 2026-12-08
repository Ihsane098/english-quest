
const express = require("express");

const {
  registerParent,
  loginParent
} = require("../controllers/auth.controller");

const router = express.Router();

// Route d'inscription
router.post("/register", registerParent);

// Route de connexion
router.post("/login", loginParent);

module.exports = router;
