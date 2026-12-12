'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createAdaptiveLumiController } = require('../controllers/adaptive-lumi.controller');

function response() {
  return {
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; }
  };
}

function fixture(poolExecute, overrides = {}) {
  const pool = { execute: poolExecute };
  const childModel = {
    findChildById: async () => ({
      id: 7, parentId: 3, helperLanguage: 'fr'
    })
  };
  const progressModel = {
    getStats: async () => ({ englishLevel: 'Explorer' })
  };
  const storyService = {
    generateStory: async (input) => ({ source: 'fallback', title: 'Test story', input })
  };
  const explanationService = {
    generateExplanation: async (input) => ({ source: 'fallback', title: 'Test explanation', input })
  };
  return {
    controller: createAdaptiveLumiController({
      pool, childModel, progressModel, storyService, explanationService,
      ...overrides
    }),
    storyService,
    explanationService
  };
}

const objectives = [
  {
    id: 'prairie-soleil-explorer-v1-rev2',
    title: 'Lexique : les animaux de la forêt',
    category: 'Vocabulary',
    description: 'Comprendre le vocabulaire des animaux et de la nature.'
  },
  {
    id: 'prairie-soleil-explorer-g1-rev2',
    title: 'Structures : décrire les animaux au présent simple',
    category: 'Grammar',
    description: 'Décrire les animaux de la forêt au présent simple.'
  },
  {
    id: 'prairie-soleil-explorer-r1-rev2',
    title: 'Lire : comprendre une histoire sur les animaux',
    category: 'Reading',
    description: 'Lire une histoire courte sur les animaux.'
  }
];

test('generates an adaptive story using the child level and MySQL objectives', async () => {
  const calls = [];
  const poolExecute = async (sql, params) => {
    calls.push(sql);
    if (sql.includes('SELECT status FROM child_world_progress')) return [[{ status: 'unlocked' }]];
    if (sql.includes('FROM world_objectives') && sql.includes('is_required=TRUE')) return [objectives];
    if (sql.includes('FROM child_objective_progress')) return [[
      { objectiveId: objectives[0].id, masteryPercentage: 35, isMastered: 0, incorrectAnswers: 3, correctAnswers: 1 }
    ]];
    throw new Error('Unexpected SQL in test');
  };
  const { controller } = fixture(poolExecute);
  const res = response();
  await controller.story({
    user: { id: '7' },
    body: { worldId: 'prairie-soleil' }
  }, res);

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.input.level, 'Explorer');
  assert.equal(res.body.input.objectives.length, 3);
  assert.deepEqual(res.body.input.weakTopics, [objectives[0].id]);
  assert.equal(calls.length, 3);
});

test('builds an explanation only from the child’s recorded incorrect answers', async () => {
  const poolExecute = async (sql) => {
    if (sql.includes('SELECT status FROM child_world_progress')) return [[{ status: 'unlocked' }]];
    if (sql.includes('FROM world_objectives') && sql.includes('active=TRUE')) return [[objectives[1]]];
    if (sql.includes('FROM question_attempts')) return [[
      {
        question: 'What does the rabbit eat?',
        options: JSON.stringify([
          { id: 'A', label: 'Carrots' },
          { id: 'B', label: 'Fish' },
          { id: 'C', label: 'Bread' }
        ]),
        correctOptionId: 'A',
        selectedOptionId: 'B'
      }
    ]];
    throw new Error('Unexpected SQL in test');
  };
  const { controller } = fixture(poolExecute);
  const res = response();
  await controller.explanation({
    user: { id: '7' },
    body: {
      worldId: 'prairie-soleil',
      objectiveId: objectives[1].id
    }
  }, res);

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.input.level, 'Explorer');
  assert.equal(res.body.input.objective.id, objectives[1].id);
  assert.deepEqual(res.body.input.recentErrors, [{
    question: 'What does the rabbit eat?',
    studentAnswer: 'Fish',
    correctAnswer: 'Carrots'
  }]);
});

test('does not generate content for a locked world', async () => {
  const poolExecute = async () => [[{ status: 'locked' }]];
  const { controller } = fixture(poolExecute);
  const res = response();
  await controller.story({
    user: { id: '7' },
    body: { worldId: 'cascade-cristal' }
  }, res);

  assert.equal(res.statusCode, 403);
  assert.equal(res.body.code, 'WORLD_LOCKED');
});
