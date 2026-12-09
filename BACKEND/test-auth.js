
const {
  hashPassword,
  verifyPassword
} = require("./services/auth.service");

async function testAuth() {
  const password = "CurioFun123!";

  // Test du hachage
  const hashedPassword = await hashPassword(password);

  console.log("Mot de passe original :", password);
  console.log("Mot de passe hache :", hashedPassword);

  // Test avec le bon mot de passe
  const correct = await verifyPassword(
    password,
    hashedPassword
  );

  console.log("Mot de passe correct :", correct);

  // Test avec un mauvais mot de passe
  const incorrect = await verifyPassword(
    "WrongPassword",
    hashedPassword
  );

  console.log("Mot de passe incorrect :", incorrect);
}

testAuth().catch(console.error);
