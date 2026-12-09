
const bcrypt = require("bcrypt");

const SALT_ROUNDS = 12;

// Hacher le mot de passe
async function hashPassword(password) {
  if (
    typeof password !== "string" ||
    password.length === 0 ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    throw new Error("Mot de passe invalide");
  }

  return await bcrypt.hash(password, SALT_ROUNDS);
}

// Verifier le mot de passe
async function verifyPassword(password, hashedPassword) {
  if (
    typeof password !== "string" ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    return false;
  }

  return await bcrypt.compare(password, hashedPassword);
}

module.exports = {
  hashPassword,
  verifyPassword
};
