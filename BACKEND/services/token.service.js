
require("dotenv").config();

const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET manquant");
}

// Generer un token
function generateToken(user) {
  if (!user.id || !["parent", "child"].includes(user.role)) {
    throw new Error("Utilisateur invalide");
  }

  return jwt.sign(
    {
      role: user.role
    },
    JWT_SECRET,
    {
      subject: String(user.id),
      algorithm: "HS256",
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
      issuer: "curiofun",
      audience: "curiofun-api"
    }
  );
}

// Verifier un token
function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET, {
    algorithms: ["HS256"],
    issuer: "curiofun",
    audience: "curiofun-api"
  });
}

module.exports = {
  generateToken,
  verifyToken
};
