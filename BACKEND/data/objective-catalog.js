'use strict';

// Catalogue V2 synchronise avec la migration 006_pedagogical_catalogue_rev2.sql.
// Les anciens identifiants sans "-rev2" restent historiques et ne sont plus actifs.
const CATALOGUE_REVISION = "rev2";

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

// Les suffixes reprennent exactement les identifiants SQL de la migration 006.
const SUFFIX_CATEGORIES = {
  "v1-rev2": "Vocabulary",
  "v2-rev2": "Vocabulary",
  "g1-rev2": "Grammar",
  "g2-rev2": "Grammar",
  "r1-rev2": "Reading",
  "s1-rev2": "Speaking"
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
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase();
}

// Cette verification concerne le sujet global fourni au generateur.
// Elle ne doit pas etre appliquee mot a mot aux titres/descriptions SQL :
// les competences de grammaire, dialogue et comprehension peuvent ne contenir
// aucun mot-cle du monde tout en etant correctement rattachees en base.
function matchesWorldTheme(value, worldId) {
  const theme = WORLD_THEMES[worldId];
  if (!theme || typeof value !== "string") return false;
  const searchableText = normalize(value);
  return theme.keywords.some((keyword) =>
    searchableText.includes(normalize(keyword))
  );
}

function objectiveIdFor(worldId, level, suffix) {
  const levelKey = LEVEL_KEYS[level];
  if (!WORLD_THEMES[worldId] || !levelKey || !SUFFIX_CATEGORIES[suffix]) {
    throw Object.assign(new Error("Unknown world, level, or V2 objective suffix"), {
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
  const description = typeof objective.description === "string"
    ? objective.description.trim()
    : "";
  const levelKey = LEVEL_KEYS[level];

  if (!WORLD_THEMES[worldId] || !levelKey) {
    throw Object.assign(new Error("Unknown objective world or level"), { code: "INVALID_OBJECTIVE" });
  }

  const expectedPrefix = worldId + "-" + levelKey + "-";
  if (!OBJECTIVE_IDS.has(id) || !id.startsWith(expectedPrefix)) {
    throw Object.assign(new Error("Objective ID does not belong to the active V2 MySQL world and level"), {
      code: "OBJECTIVE_SCOPE_MISMATCH"
    });
  }

  const suffix = id.slice(expectedPrefix.length);
  if (SUFFIX_CATEGORIES[suffix] !== category) {
    throw Object.assign(new Error("Objective category does not match its V2 MySQL ID suffix"), {
      code: "OBJECTIVE_CATEGORY_MISMATCH"
    });
  }

  if (!title || (objective.description !== undefined && typeof objective.description !== "string")) {
    throw Object.assign(new Error("Objective title or description is invalid"), {
      code: "INVALID_OBJECTIVE"
    });
  }

  // Le monde est valide par la cle world_id de MySQL et par le prefixe de l'ID.
  // Les mots du titre/description ne sont pas un contrat de categorisation fiable.
  return {
    id,
    title,
    category,
    suffix,
    ...(description ? { description } : {})
  };
}

module.exports = {
  CATALOGUE_REVISION,
  WORLD_THEMES,
  LEVEL_KEYS,
  SUFFIX_CATEGORIES,
  OBJECTIVE_IDS,
  objectiveIdFor,
  matchesWorldTheme,
  validateObjective
};
