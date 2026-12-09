const { chatWithLumi } = require("../services/lumi-chat.service");

async function replyToLumi(req, res) {
    const { message, history } = req.body || {};

    if (
        typeof message !== "string" ||
        message.trim().length === 0 ||
        message.length > 500
    ) {
        return res.status(400).json({
            message: "Le message est invalide ou trop long."
        });
    }

    try {
        const reply = await chatWithLumi({ message, history });

        return res.status(200).json({ reply });
    } catch (error) {
        if (error.code === "VALIDATION") {
            return res.status(400).json({
                message: "Le message ou l'historique est invalide."
            });
        }

        console.error(
            "Erreur conversation Lumi :",
            error.code || error.name || "AI_ERROR"
        );

        if (
            error.message === "Cle API manquante" ||
            error.message === "Modele IA manquant"
        ) {
            return res.status(503).json({
                message: "Le service IA de Lumi n'est pas configure."
            });
        }

        return res.status(502).json({
            message: "Lumi ne peut pas repondre pour le moment. Reessaie dans un instant."
        });
    }
}

module.exports = {
    replyToLumi
};
