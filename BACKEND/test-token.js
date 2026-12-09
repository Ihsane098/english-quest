
const {
  generateToken,
  verifyToken
} = require("./services/token.service");

// Utilisateur fictif
const user = {
  id: 1,
  role: "parent"
};

// Test de generation
const token = generateToken(user);
console.log("Token genere avec succes !");

// Test de verification
const decoded = verifyToken(token);

console.log("Identifiant :", decoded.sub);
console.log("Role :", decoded.role);
console.log("Token valide : true");

// Test avec un token invalide
try {
  verifyToken("token-invalide");
  console.error("ERREUR : token invalide accepte");
  process.exitCode = 1;
} catch (error) {
  console.log("Token invalide refuse : true");
}
