// Teste la meme configuration MySQL que le backend CurioFun.
const pool = require("./config/db");

async function testConnection() {
  try {
    const ok = await pool.testConnection();
    console.log(ok ? "Connexion a MySQL reussie !" : "Connexion MySQL non valide.");
  } catch (error) {
    console.error("Erreur de connexion MySQL :", error.code || error.name);
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

testConnection();
