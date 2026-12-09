const { rateLimit } = require("express-rate-limit");

// Limitation des connexions parents
const parentLoginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Trop de tentatives de connexion. Reessayez dans quelques minutes."
    }
});

// Limitation des connexions enfants
const childLoginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Trop de tentatives de connexion. Demande de l'aide a ton parent."
    }
});

// Limitation des inscriptions
const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Trop de demandes d'inscription. Reessayez plus tard."
    }
});

// Limitation de la conversation IA pendant le prototype.
const lumiChatLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Lumi a besoin d'une petite pause. Reessaie dans quelques minutes."
    }
});

module.exports = {
    parentLoginLimiter,
    childLoginLimiter,
    registerLimiter,
    lumiChatLimiter
};
