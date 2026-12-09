
// Importation des bibliotheques
const mysql = require('mysql2/promise');
const path = require('node:path');
const fs = require('node:fs');

// Charger les variables du fichier .env
try {
    process.loadEnvFile(
        path.join(__dirname, '..', '.env')
    );
} catch (e) {
    if (e.code !== 'ENOENT') throw e;
}

// Configuration de la connexion MySQL
const dbHost = process.env.DB_HOST || '127.0.0.1';
const isLocalDatabase = ['127.0.0.1', 'localhost', '::1'].includes(dbHost);

const config = {
    host: dbHost,
    // Autorise la recuperation de la cle RSA uniquement pour MySQL local.
    // Pour une base distante, preferer TLS ou DB_SERVER_PUBLIC_KEY_PATH.
    allowPublicKeyRetrieval: isLocalDatabase,
    port: Number(process.env.DB_PORT || 3306),
    database: process.env.DB_NAME || 'curiofun',
    user: process.env.DB_USER || 'curiofun_app',
    password: process.env.DB_PASSWORD,

    waitForConnections: true,
    connectionLimit: 10,
    charset: 'utf8mb4',
    decimalNumbers: true,
    dateStrings: true
};

// NOUVEAU : charger la cle publique RSA locale
if (process.env.DB_SERVER_PUBLIC_KEY_PATH) {
    config.serverPublicKey = fs.readFileSync(
        path.resolve(
            __dirname,
            '..',
            process.env.DB_SERVER_PUBLIC_KEY_PATH
        ),
        'utf8'
    );
}

// Verifier le mot de passe
if (!config.password) {
    throw new Error(
        'DB_PASSWORD manquant dans BACKEND/.env'
    );
}

// Verifier le port
if (!Number.isInteger(config.port) ||
    config.port < 1 ||
    config.port > 65535) {
    throw new Error('DB_PORT invalide');
}

// Creer le pool de connexions
const pool = mysql.createPool(config);

// Exporter le pool pour les modeles
module.exports = pool;

// Fonction de test de connexion
module.exports.testConnection = async () => {
    const [[row]] = await pool.query(
        'SELECT 1 AS ok'
    );

    return row.ok === 1;
};
