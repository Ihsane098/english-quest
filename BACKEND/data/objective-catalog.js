'use strict';

// Catalogue synchronisé avec BACKEND/database/migrations/005_adaptive_learning.sql.
// Les IDs restent ceux de MySQL : monde + niveau + suffixe pédagogique.
const WORLD_THEMES = {
  "prairie-soleil": {
    theme: "Animals and nature",
    keywords: ["animal", "animals", "animaux", "nature", "forest", "forêt", "habitat", "faune", "flore"]
  },
  "cascade-cristal": {
    theme: "Colors and weather",
    keywords: ["color", "colour", "couleur", "weather", "météo", "meteo", "temps", "pluie", "rain", "cloud", "nuage", "sun", "soleil"]
  },
  "sommets-etoiles": {
    theme: "Expressions and emotions",
    keywords: ["emotion", "émotion", "feeling", "feel", "sentiment", "expression", "se sentir"]
  },
  "chateau-nuages": {
    theme: "Vocabulary and revision",
    keywords: ["vocabulaire", "lexique", "révision", "revision", "mot", "mots", "word", "vocabulary", "grammar", "grammaire", "reading", "lecture"]
  }
};

const LEVEL_KEYS = {
  Starter: "starter",
  Explorer: "explorer",
  Adventurer: "adventurer"
};

const SUFFIX_CATEGORIES = {
  v1: "Vocabulary",
  v2: "Vocabulary",
  g1: "Grammar",
  g2: "Grammar",
  r1: "Reading",
  s1: "Speaking"
};

const WORLD_IDS = Object.keys(WORLD_THEMES);
const OBJECTIVE_IDS = new Set(
  WORLD_IDS.flatMap((worldId) =>
    Object.values(LEVEL_KEYS).flatMap((levelKey) =>
      Object.keys(SUFFIX_CATEGORIES).map((suffix) =>
        worldId + "-" + levelKey + "-" + suffix
      )
    )
  )
);

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function matchesWorldTheme(value, worldId) {
  const theme = WORLD_THEMES[worldId];
  if (!theme || typeof value !== "string") return false;
  const searchableText = normalize(value);
  return theme.keywords.some((keyword) => searchableText.includes(normalize(keyword)));
}

function objectiveIdFor(worldId, level, suffix) {
  const levelKey = LEVEL_KEYS[level];
  if (!WORLD_THEMES[worldId] || !levelKey || !SUFFIX_CATEGORIES[suffix]) {
    throw Object.assign(new Error("Unknown world, level, or objective suffix"), {
      code: "INVALID_OBJECTIVE"
    });
  }
  return worldId + "-" + levelKey + "-" + suffix;
}

function validateObjective(objective, worldId, level) {
  if (!objective || typeof objective !== "object" || Array.isArray(objective)) {
    throw Object.assign(new Error("Objective must be an object"), { code: "INVALID_OBJECTIVE" });
  }

  const id = typeof objective.id === "string" ? objective.id.trim() : "";
  const title = typeof objective.title === "string" ? objective.title.trim() : "";
  const category = typeof objective.category === "string" ? objective.category.trim() : "";
  const levelKey = LEVEL_KEYS[level];
  const expectedPrefix = worldId + "-" + levelKey + "-";

  if (!OBJECTIVE_IDS.has(id) || !id.startsWith(expectedPrefix)) {
    throw Object.assign(new Error("Objective ID does not belong to this MySQL world and level"), {
      code: "OBJECTIVE_SCOPE_MISMATCH"
    });
  }

  const suffix = id.slice(expectedPrefix.length);
  if (SUFFIX_CATEGORIES[suffix] !== category) {
    throw Object.assign(new Error("Objective category does not match its MySQL ID suffix"), {
      code: "OBJECTIVE_CATEGORY_MISMATCH"
    });
  }

  const theme = WORLD_THEMES[worldId];
  const searchableText = normalize(title + " " + (objective.description || ""));
  if (!theme.keywords.some((keyword) => searchableText.includes(normalize(keyword)))) {
    throw Object.assign(
      new Error("Objective title/description conflicts with the frontend theme: " + theme.theme),
      { code: "OBJECTIVE_THEME_MISMATCH" }
    );
  }

  return { id, title, category, suffix };
}

module.exports = {
  WORLD_THEMES,
  LEVEL_KEYS,
  SUFFIX_CATEGORIES,
  OBJECTIVE_IDS,
  objectiveIdFor,
  matchesWorldTheme,
  validateObjective
};
