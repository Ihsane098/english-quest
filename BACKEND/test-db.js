
require("dotenv").config();
const mysql = require("mysql2/promise");

async function testConnection() {
  let connection;

  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    const [rows] = await connection.query(
      "SELECT DATABASE() AS db"
    );

    console.log("Connexion a MySQL reussie !");
    console.log("Base de donnees :", rows[0].db);

  } catch (error) {
    console.error("Erreur de connexion :", error.code);
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    if (connection) await connection.end();
  }
}

testConnection();
