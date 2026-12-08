
const {
    generateAIResponse
} = require("./services/ai.service");

async function testAI() {

    try {

        const result = await generateAIResponse(

            "Tu es un assistant pedagogique pour des enfants " +
            "de 10 a 12 ans qui apprennent l'anglais. " +
            "Reponds uniquement avec un objet JSON contenant " +
            "les cles explanation et suggestion.",

            "Un enfant a ecrit : She go to school. " +
            "Explique simplement son erreur en francais " +
            "et donne un exemple en anglais."

        );

        console.log("Connexion IA reussie !");
        console.log(JSON.stringify(result, null, 2));

    } catch (error) {

        console.error("Erreur :", error.message);

    }
}

testAI();
