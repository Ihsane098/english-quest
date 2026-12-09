
// Importation des services d'authentification
const {
    hashPassword,
    verifyPassword
} = require("../services/auth.service");

const {
    generateToken
} = require("../services/token.service");

// Importation des modeles MySQL
const childModel = require("../models/child.model");
const progressModel = require("../models/progress.model");

// Verification du pseudonyme
function isValidNickname(nickname) {
    return (
        typeof nickname === "string" &&
        nickname.trim().length >= 1 &&
        nickname.trim().length <= 24
    );
}

// Verification du code PIN
function isValidPin(pin) {
    return (
        typeof pin === "string" &&
        /^\d{4,8}$/.test(pin)
    );
}

// Verification des identifiants
function validId(value) {
    if (!/^[1-9]\d*$/.test(String(value))) {
        return false;
    }

    const number = Number(value);

    return (
        Number.isSafeInteger(number) &&
        number <= 4294967295
    );
}

// Gestion des erreurs
function handleError(res, error) {

    if (error.code === "DUPLICATE") {
        return res.status(409).json({
            message: "Ce pseudonyme est deja utilise"
        });
    }

    if (error.code === "VALIDATION") {
        return res.status(400).json({
            message: "Donnees invalides"
        });
    }

    if (error.code === "NOT_FOUND") {
        return res.status(404).json({
            message: "Profil enfant introuvable"
        });
    }

    console.error(
        "Erreur enfant :",
        error.code || error.name
    );

    return res.status(500).json({
        message: "Erreur interne du serveur"
    });
}

// Creation d'un profil enfant
async function createChild(req, res) {

    try {

        const {
            nickname,
            pin,
            schoolYear,
            avatar = "lumi",
            helperLanguage = "fr"
        } = req.body || {};

        // Identification du parent connecte
        if (!validId(req.user?.id)) {
            return res.status(401).json({
                message: "Session parent invalide"
            });
        }

        const parentId = Number(req.user.id);

        if (!isValidNickname(nickname)) {
            return res.status(400).json({
                message: "Pseudonyme invalide"
            });
        }

        if (!isValidPin(pin)) {
            return res.status(400).json({
                message: "Le PIN doit contenir entre 4 et 8 chiffres"
            });
        }

        if (![5, 6, "5", "6"].includes(schoolYear)) {
            return res.status(400).json({
                message: "Annee scolaire invalide"
            });
        }

        if (
            typeof avatar !== "string" ||
            avatar.trim().length === 0 ||
            avatar.length > 80
        ) {
            return res.status(400).json({
                message: "Avatar invalide"
            });
        }

        if (!["fr", "ar", "es", "en"].includes(helperLanguage)) {
            return res.status(400).json({
                message: "Langue invalide"
            });
        }

        // Hachage du PIN
        const pinHash = await hashPassword(pin);

        // Enregistrement du profil dans MySQL
        const child = await childModel.createChild({
            parentId,
            nickname: nickname.trim(),
            schoolYear: Number(schoolYear),
            avatar: avatar.trim(),
            helperLanguage,
            pinHash
        });

        return res.status(201).json({
            message: "Profil enfant cree avec succes",
            child
        });

    } catch (error) {
        return handleError(res, error);
    }
}

// Recuperation des enfants du parent
async function getChildren(req, res) {

    try {

        if (!validId(req.user?.id)) {
            return res.status(401).json({
                message: "Session parent invalide"
            });
        }

        const parentId = Number(req.user.id);

        const children =
            await childModel.listChildrenByParent(parentId);

        return res.status(200).json({
            children
        });

    } catch (error) {
        return handleError(res, error);
    }
}

// Construction de la session enfant
async function buildChildSession(child) {

    // Recuperation du niveau et des statistiques
    const stats = await progressModel.getStats(
        Number(child.id),
        Number(child.parentId)
    );

    const englishLevel = stats?.englishLevel ?? null;

    // Generation du JWT enfant
    const accessToken = generateToken({
        id: child.id,
        role: "child"
    });

    // Informations publiques uniquement
    return {
        child: {
            id: child.id,
            parentId: child.parentId,
            nickname: child.nickname,
            schoolYear: child.schoolYear,
            avatar: child.avatar,
            helperLanguage: child.helperLanguage,
            englishLevel,
            has_taken_test: englishLevel !== null
        },
        accessToken
    };
}

// Connexion de l'enfant par pseudonyme et PIN
async function loginChild(req, res) {

    try {

        const { nickname, pin } = req.body || {};

        if (
            !isValidNickname(nickname) ||
            !isValidPin(pin)
        ) {
            return res.status(400).json({
                message: "Pseudonyme ou PIN invalide"
            });
        }

        const child =
            await childModel.findChildByNickname(
                nickname.trim()
            );

        if (!child) {
            return res.status(401).json({
                message: "Pseudonyme ou PIN incorrect"
            });
        }

        // Verification du PIN avec bcrypt
        const validPin = await verifyPassword(
            pin,
            child.pinHash
        );

        if (!validPin) {
            return res.status(401).json({
                message: "Pseudonyme ou PIN incorrect"
            });
        }

        const session = await buildChildSession(child);

        return res.status(200).json({
            message: "Connexion enfant reussie",
            ...session
        });

    } catch (error) {
        return handleError(res, error);
    }
}

// Ouverture d'une session enfant par son parent
async function createChildSession(req, res) {

    try {

        if (!validId(req.user?.id)) {
            return res.status(401).json({
                message: "Session parent invalide"
            });
        }

        if (!validId(req.params.id)) {
            return res.status(400).json({
                message: "Identifiant enfant invalide"
            });
        }

        const parentId = Number(req.user.id);
        const childId = Number(req.params.id);

        // Verification que l'enfant appartient au parent
        const child =
            await childModel.findChildByIdAndParent(
                childId,
                parentId
            );

        if (!child) {
            return res.status(404).json({
                message: "Profil enfant introuvable"
            });
        }

        const session = await buildChildSession(child);

        return res.status(200).json({
            message: "Session enfant ouverte avec succes",
            ...session
        });

    } catch (error) {
        return handleError(res, error);
    }
}

// Exportation des controleurs
module.exports = {
    createChild,
    getChildren,
    loginChild,
    createChildSession
};
