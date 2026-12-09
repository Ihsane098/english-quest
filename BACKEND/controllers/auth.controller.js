
// Importation des services d'authentification
const {
    hashPassword,
    verifyPassword
} = require("../services/auth.service");

const {
    generateToken
} = require("../services/token.service");

// Importation du modele parent
const {
    createParent,
    findParentByEmail
} = require("../models/parent.model");

// Verification de l'adresse email
function isValidEmail(email) {
    return (
        typeof email === "string" &&
        email.length <= 254 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    );
}

// Verification du mot de passe
function isValidPassword(password) {
    return (
        typeof password === "string" &&
        password.length >= 8 &&
        Buffer.byteLength(password, "utf8") <= 72
    );
}

// Inscription d'un parent
async function register(req, res) {
    try {
        const { name, email, password } = req.body || {};

        // Verification du nom
        if (
            typeof name !== "string" ||
            name.trim().length === 0 ||
            name.trim().length > 80
        ) {
            return res.status(400).json({
                message: "Nom invalide"
            });
        }

        // Verification de l'email
        if (!isValidEmail(email)) {
            return res.status(400).json({
                message: "Adresse email invalide"
            });
        }

        // Verification du mot de passe
        if (!isValidPassword(password)) {
            return res.status(400).json({
                message: "Mot de passe invalide : 8 caracteres minimum et 72 octets maximum"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Verification de l'existence du compte
        const existingParent =
            await findParentByEmail(normalizedEmail);

        if (existingParent) {
            return res.status(409).json({
                message: "Cette adresse email est deja utilisee"
            });
        }

        // Hachage du mot de passe
        const passwordHash = await hashPassword(password);

        // Enregistrement dans MySQL
        const parent = await createParent({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash
        });

        // Generation du JWT
        const accessToken = generateToken({
            id: parent.id,
            role: "parent"
        });

        return res.status(201).json({
            message: "Compte parent cree avec succes",
            parent,
            accessToken
        });

    } catch (error) {

        if (error.code === "DUPLICATE") {
            return res.status(409).json({
                message: "Cette adresse email est deja utilisee"
            });
        }

        if (error.code === "VALIDATION") {
            return res.status(400).json({
                message: "Donnees invalides"
            });
        }

        console.error("Erreur inscription :", error.code || error.name);

        return res.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// Connexion d'un parent
async function login(req, res) {
    try {
        const { email, password } = req.body || {};

        // Verification des donnees
        if (
            !isValidEmail(email) ||
            !isValidPassword(password)
        ) {
            return res.status(400).json({
                message: "Email ou mot de passe invalide"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // Recherche du parent dans MySQL
        const parent =
            await findParentByEmail(normalizedEmail);

        if (!parent) {
            return res.status(401).json({
                message: "Email ou mot de passe incorrect"
            });
        }

        // Verification du mot de passe avec bcrypt
        const validPassword = await verifyPassword(
            password,
            parent.passwordHash
        );

        if (!validPassword) {
            return res.status(401).json({
                message: "Email ou mot de passe incorrect"
            });
        }

        // Generation du JWT
        const accessToken = generateToken({
            id: parent.id,
            role: "parent"
        });

        // Retour des informations sans le hash
        return res.status(200).json({
            message: "Connexion reussie",
            parent: {
                id: parent.id,
                name: parent.name,
                email: parent.email,
                createdAt: parent.createdAt
            },
            accessToken
        });

    } catch (error) {

        console.error("Erreur connexion :", error.code || error.name);

        return res.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// Exportation des controleurs
module.exports = {
    register,
    login
};
