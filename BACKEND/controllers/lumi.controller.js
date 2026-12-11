const {
    generateStory,
    practiceWithLumi
} = require("../services/lumi.service");

async function createStory(req, res) {
    try {
        const story = await generateStory(req.body || {});
        return res.status(200).json(story);
    } catch (error) {
        console.error("Erreur génération histoire Lumi :", error.status || error.name);
        return res.status(error.status || 502).json({
            message: error.status === 400
                ? error.message
                : "Lumi ne peut pas générer une histoire pour le moment. Réessaie."
        });
    }
}

async function handlePractice(req, res) {
    try {
        const result = await practiceWithLumi(req.body || {});
        return res.status(200).json(result);
    } catch (error) {
        console.error("Erreur pratique orale Lumi :", error.status || error.name);
        return res.status(error.status || 502).json({
            message: error.status === 400
                ? error.message
                : "Lumi ne peut pas répondre pour le moment. Réessaie."
        });
    }
}

module.exports = {
    createStory,
    handlePractice
};
