'use strict';

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "../services/story.service.js"), "utf8");
const fallbackStories = require("../data/fallback-stories");

function fixture(aiResponse) {
  const moduleObject = { exports: {} };
  let calls = 0;
  const dependencies = {
    "./ai.service": {
      generateAIResponse: async (...args) => {
        calls += 1;
        return aiResponse(...args);
      }
    },
    "../data/fallback-stories": fallbackStories
  };
  vm.runInNewContext(source, {
    module: moduleObject,
    require: (name) => {
      if (!Object.prototype.hasOwnProperty.call(dependencies, name)) {
        throw new Error("Unexpected dependency: " + name);
      }
      return dependencies[name];
    },
    console: { warn() {} }
  });
  return { service: moduleObject.exports, calls: () => calls };
}

function context(overrides = {}) {
  return {
    level: "Explorer",
    cefr: "A1+",
    worldId: "prairie-soleil",
    topic: "Animals and nature",
    schoolYear: 5,
    helperLanguage: "fr",
    objectives: [
      { id: "animal-vocabulary", title: "Learn animal names", category: "Vocabulary" },
      { id: "present-simple", title: "Describe animals", category: "Grammar" }
    ],
    weakTopics: ["present-simple"],
    masteredTopics: ["animal-vocabulary"],
    ...overrides
  };
}

function validAIStory() {
  return {
    title: "A Visit to the Garden",
    emoji: "🌼",
    english: "A young explorer visits the green garden with a friendly guide. They notice three bright flowers near a quiet pond. The guide describes the weather and asks the explorer to compare the colors. After the lesson, they write simple notes about what they saw, which animals visited, and how the plants changed during the warm afternoon.",
    words: [
      { en: "garden", translation: "jardin" },
      { en: "flowers", translation: "fleurs" },
      { en: "pond", translation: "étang" }
    ],
    objectiveIds: ["animal-vocabulary", "present-simple"],
    questions: [
      {
        id: "q1", objectiveId: "animal-vocabulary", question: "Where does the explorer go?",
        options: [{id:"A",label:"To a garden"},{id:"B",label:"To a station"},{id:"C",label:"To a cinema"}],
        correctOptionId: "A", explanation: "L'explorateur visite un jardin."
      },
      {
        id: "q2", objectiveId: "present-simple", question: "What do they notice?",
        options: [{id:"A",label:"Three flowers"},{id:"B",label:"Two buses"},{id:"C",label:"Four books"}],
        correctOptionId: "A", explanation: "Ils remarquent trois fleurs."
      },
      {
        id: "q3", objectiveId: "animal-vocabulary", question: "What do they write after the lesson?",
        options: [{id:"A",label:"A song"},{id:"B",label:"Simple notes"},{id:"C",label:"A recipe"}],
        correctOptionId: "B", explanation: "Ils écrivent des notes simples."
      }
    ]
  };
}

test("generates a validated AI story and preserves supplied objective IDs", async () => {
  const f = fixture(() => validAIStory());
  const result = await f.service.generateStory(context());

  assert.equal(result.source, "ai");
  assert.equal(result.worldId, "prairie-soleil");
  assert.equal(result.level, "Explorer");
  assert.deepEqual(Array.from(result.objectiveIds), ["animal-vocabulary", "present-simple"]);
  assert.equal(result.questions.length, 3);
  assert.ok(result.questions.every((question) => question.options.length === 3));
  assert.equal(f.calls(), 1);
});

test("normalizes localized option labels returned as objects", async () => {
  const response = validAIStory();
  response.questions[0].options = [
    { id: "A", label: { en: "To a garden", fr: "Dans un jardin" } },
    { id: "B", label: { en: "To a station", fr: "À une gare" } },
    { id: "C", label: { en: "To a cinema", fr: "Au cinéma" } }
  ];
  const f = fixture(() => response);
  const result = await f.service.generateStory(context());

  assert.equal(result.source, "ai");
  assert.equal(result.questions[0].options[0].label, "To a garden");
});

test("fallback stories exist for all four worlds and all three levels", async () => {
  const f = fixture(() => { throw new Error("Groq unavailable"); });
  const worlds = ["prairie-soleil", "cascade-cristal", "sommets-etoiles", "chateau-nuages"];
  const levels = [
    ["Starter", "A1"],
    ["Explorer", "A1+"],
    ["Adventurer", "A2"]
  ];

  for (const worldId of worlds) {
    for (const [level, cefr] of levels) {
      const result = await f.service.generateStory(context({ worldId, level, cefr }));
      assert.equal(result.source, "fallback");
      assert.equal(result.worldId, worldId);
      assert.equal(result.level, level);
      assert.equal(result.questions.length, 3);
      assert.ok(result.questions.every((question) =>
        question.options.length === 3 &&
        question.options.some((option) => option.id === question.correctOptionId)
      ));
    }
  }
  assert.equal(f.calls(), 12);
});

test("falls back if Groq returns an invented objective ID", async () => {
  const invalid = validAIStory();
  invalid.questions[0].objectiveId = "invented-objective";
  const f = fixture(() => invalid);
  const result = await f.service.generateStory(context());

  assert.equal(result.source, "fallback");
  assert.ok(result.objectiveIds.every((id) =>
    ["animal-vocabulary", "present-simple"].includes(id)
  ));
});

test("rejects an unknown world, mismatched CEFR, and unknown topic IDs", () => {
  const f = fixture(() => validAIStory());

  assert.throws(() => f.service.validateStoryInput(context({ worldId: "unknown-world" })), {
    code: "INVALID_WORLD"
  });
  assert.throws(() => f.service.validateStoryInput(context({ cefr: "A2" })), {
    code: "LEVEL_MISMATCH"
  });
  assert.throws(() => f.service.validateStoryInput(context({ weakTopics: ["not-an-objective"] })), {
    code: "INVALID_INPUT"
  });
});

test("fallback uses the requested helper language for vocabulary and explanations", async () => {
  const f = fixture(() => { throw new Error("offline"); });
  const result = await f.service.generateStory(context({ level: "Starter", cefr: "A1", helperLanguage: "es" }));

  assert.equal(result.source, "fallback");
  assert.equal(result.words[0].translation, "conejo");
  assert.match(result.questions[0].explanation, /bosque/i);
});
