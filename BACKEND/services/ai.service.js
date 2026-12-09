require("dotenv").config();

const API_URL =
    "https://api.groq.com/openai/v1/chat/completions";

async function generateAIResponse(systemPrompt, userPrompt) {
    if (!process.env.API_KEY) {
        throw new Error("Cle API manquante");
    }

    if (!process.env.AI_MODEL) {
        throw new Error("Modele IA manquant");
    }

    const response = await fetch(API_URL, {
        method: "POST",

        headers: {
            "Authorization": `Bearer ${process.env.API_KEY}`,
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            model: process.env.AI_MODEL,

            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: "user",
                    content: userPrompt
                }
            ],

            temperature: 0.2,
            reasoning_effort: "low",
            include_reasoning: false,
            max_completion_tokens: 1500,

            response_format: {
                type: "json_object"
            }
        }),

        signal: AbortSignal.timeout(30000)
    });

    if (!response.ok) {
        const error = new Error(`Erreur API Groq : ${response.status}`);
        error.status = response.status;
        throw error;
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
        throw new Error("Reponse IA vide");
    }

    return JSON.parse(content);
}

module.exports = {
    generateAIResponse
};
