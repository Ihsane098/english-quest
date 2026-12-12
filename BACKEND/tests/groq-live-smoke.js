'use strict';

// Test d'intégration réel : nécessite BACKEND/.env avec API_KEY et AI_MODEL.
// Exécuter depuis BACKEND : node tests/groq-live-smoke.js
// N'affiche jamais la clé API et n'utilise pas MySQL.

const path = require("node:path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const { generateAIResponse } = require("../services/ai.service");
const { generateStory } = require("../services/story.service");

const { generateExplanation } = require("../services/explanation.service");

// Intercepte uniquement les réponses HTTP en erreur pour afficher le message
// détaillé renvoyé par Groq. Le corps de la requête et la clé ne sont jamais affichés.
const originalFetch = global.fetch;
global.fetch = async (...args) => {
  const response = await originalFetch(...args);
  if (!response.ok) {
    const details = await response.clone().json().catch(() => null);
    const message = details?.error?.message || details?.message || "Groq did not provide a JSON error message";
    console.error("Détail de l'erreur Groq :", message);
  }
  return response;
};

async function main() {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY est absente de BACKEND/.env. La clé n'est jamais affichée.");
  }
  if (!process.env.AI_MODEL) {
    throw new Error("AI_MODEL est absent de BACKEND/.env.");
  }
  if (process.env.AI_MODEL !== "openai/gpt-oss-20b") {
    throw new Error("Ce test attend AI_MODEL=openai/gpt-oss-20b. Vérifie BACKEND/.env.");
  }

  console.log("Modèle demandé :", process.env.AI_MODEL);
  console.log("Clé API : présente (valeur masquée)");

  // 1) Vérification directe de l'authentification et du modèle Groq.
  const probe = await generateAIResponse(
    'Return only a JSON object with exactly one field: {"status":"ok"}.',
    "Confirm the API connection."
  );
  if (probe.status !== "ok") {
    throw new Error("La réponse de vérification Groq n'a pas le format attendu.");
  }
  console.log("1/3 Connexion Groq : OK");

  // 2) Vérification du chemin réel de génération d'une histoire.
  const story = await generateStory({
    level: "Explorer",
    cefr: "A1+",
    worldId: "prairie-soleil",
    topic: "Animals and nature",
    schoolYear: 5,
    helperLanguage: "fr",
    objectives: [
      { id: "prairie-soleil-explorer-v1-rev2", title: "Lexique : les animaux de la forêt", category: "Vocabulary" },
      { id: "prairie-soleil-explorer-g1-rev2", title: "Structures : décrire les animaux au présent simple", category: "Grammar" },
      { id: "prairie-soleil-explorer-r1-rev2", title: "Lire : comprendre une histoire sur les animaux", category: "Reading" }
    ],
    weakTopics: ["prairie-soleil-explorer-g1-rev2"],
    masteredTopics: ["prairie-soleil-explorer-v1-rev2"]
  });
  if (story.source !== "ai") {
    throw new Error("Short Story a utilisé le fallback. Vérifie la réponse du modèle et les journaux Groq.");
  }
  if (!story.title || !Array.isArray(story.questions) || story.questions.length !== 3) {
    throw new Error("Groq a répondu, mais l'histoire ne respecte pas le contrat attendu.");
  }
  console.log("2/3 Short Story Groq : OK —", story.title);

  // 3) Vérification du chemin réel des explications personnalisées.
  const explanation = await generateExplanation({
    level: "Explorer",
    cefr: "A1+",
    worldId: "prairie-soleil",
    helperLanguage: "fr",
    objective: {
      id: "prairie-soleil-explorer-g1-rev2",
      title: "Structures : décrire les animaux au présent simple",
      category: "Grammar"
    },
    recentErrors: [
      {
        question: "She ___ to school.",
        studentAnswer: "go",
        correctAnswer: "goes"
      },
      {
        question: "He ___ football.",
        studentAnswer: "play",
        correctAnswer: "plays"
      }
    ]
  });
  if (explanation.source !== "ai") {
    throw new Error("Explanation a utilisé le fallback. Vérifie la réponse du modèle et les journaux Groq.");
  }
  if (!explanation.title || !explanation.practiceQuestion) {
    throw new Error("Groq a répondu, mais l'explication ne respecte pas le contrat attendu.");
  }
  console.log("3/3 Explanation Groq : OK —", explanation.title);
  console.log("SUCCÈS : les deux services ont reçu une réponse du modèle Groq réel.");
}

main().catch((error) => {
  console.error("ÉCHEC DU TEST GROQ :", error.message);
  process.exitCode = 1;
});
