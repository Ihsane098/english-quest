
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

module.exports = {
    parentLoginLimiter,
    childLoginLimiter,
    registerLimiter
};
