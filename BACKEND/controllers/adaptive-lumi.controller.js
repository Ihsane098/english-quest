'use strict';

const { WORLD_THEMES, validateObjective } = require('../data/objective-catalog');

const LEVELS = new Set(['Starter', 'Explorer', 'Adventurer']);
const LANGUAGES = new Set(['fr', 'ar', 'es', 'en']);
const WORLD_IDS = new Set(Object.keys(WORLD_THEMES));

function childIdFrom(req) {
  const id = Number(req.user?.id);
  return Number.isSafeInteger(id) && id > 0 && id <= 4294967295 ? id : null;
}

function sendError(res, error) {
  const statuses = {
    INVALID_INPUT: 400,
    INVALID_WORLD: 400,
    INVALID_LEVEL: 400,
    INVALID_LANGUAGE: 400,
    INVALID_OBJECTIVE: 400,
    INVALID_OBJECTIVES: 400,
    INVALID_ERRORS: 400,
    PERSONAL_DATA_NOT_ALLOWED: 400,
    NOT_FOUND: 404,
    PLACEMENT_REQUIRED: 403,
    WORLD_LOCKED: 403,
    NO_RECENT_ERRORS: 409,
    OBJECTIVE_THEME_MISMATCH: 409,
    OBJECTIVE_SCOPE_MISMATCH: 409,
    OBJECTIVE_CATEGORY_MISMATCH: 409,
    OBJECTIVE_CATALOG_ALIGNMENT_REQUIRED: 409,
    NO_EXPLANATION_FALLBACK: 422
  };
  const status = statuses[error.code] || 500;
  if (status === 500) {
    console.error('Adaptive Lumi controller:', error.code || error.name || 'Error');
    return res.status(500).json({ message: 'Service pédagogique indisponible' });
  }
  return res.status(status).json({
    code: error.code,
    message: error.message
  });
}

function fail(code, message) {
  throw Object.assign(new Error(message), { code });
}

function parseOptions(value) {
  const options = typeof value === 'string' ? JSON.parse(value) : value;
  if (!Array.isArray(options)) return [];
  return options;
}

function createAdaptiveLumiController({
  pool,
  childModel,
  progressModel,
  storyService,
  explanationService
}) {
  async function childContext(req) {
    const childId = childIdFrom(req);
    if (!childId) fail('INVALID_INPUT', 'Session enfant invalide');

    const child = await childModel.findChildById(childId);
    if (!child) fail('NOT_FOUND', 'Profil enfant introuvable');

    const stats = await progressModel.getStats(childId, Number(child.parentId));
    const level = stats?.englishLevel;
    if (!LEVELS.has(level)) fail('PLACEMENT_REQUIRED', 'Le test de niveau est obligatoire');

    return { childId, child, level };
  }

  async function accessibleWorld(childId, worldId) {
    if (typeof worldId !== 'string' || !WORLD_IDS.has(worldId)) {
      fail('INVALID_WORLD', 'Monde inconnu');
    }
    const [[row]] = await pool.execute(
      'SELECT status FROM child_world_progress WHERE child_id=? AND world_id=?',
      [childId, worldId]
    );
    if (!row || row.status === 'locked') {
      fail('WORLD_LOCKED', 'Ce monde n’est pas encore débloqué');
    }
  }

  function helperLanguage(body, child) {
    const language = body?.helperLanguage ?? child.helperLanguage ?? 'fr';
    if (typeof language !== 'string' || !LANGUAGES.has(language)) {
      fail('INVALID_LANGUAGE', 'Langue d’aide non prise en charge');
    }
    return language;
  }

  async function objectivesFor(worldId, level) {
    const [rows] = await pool.execute(
      `SELECT id, title, category, description
       FROM world_objectives
       WHERE world_id=? AND english_level=? AND active=TRUE AND is_required=TRUE
       ORDER BY category, id`,
      [worldId, level]
    );
    if (!rows.length || rows.length > 8) {
      fail('INVALID_OBJECTIVES', 'Aucun catalogue pédagogique valide pour ce monde et ce niveau');
    }

    try {
      return rows.map((row) => validateObjective(row, worldId, level));
    } catch (error) {
      fail(
        'OBJECTIVE_CATALOG_ALIGNMENT_REQUIRED',
        'Le catalogue MySQL doit être aligné avec le thème du monde avant d’activer cette activité.'
      );
    }
  }

  async function topics(req, res) {
    try {
      const { childId, level } = await childContext(req);
      const worldId = req.query.worldId;
      await accessibleWorld(childId, worldId);
      const objectives = await objectivesFor(worldId, level);
      const [progress] = await pool.execute(
        `SELECT objective_id AS objectiveId, mastery_percentage AS masteryPercentage,
                is_mastered AS isMastered, incorrect_answers AS incorrectAnswers,
                correct_answers AS correctAnswers
         FROM child_objective_progress
         WHERE child_id=? AND objective_id IN (${objectives.map(() => '?').join(',')})`,
        [childId, ...objectives.map((item) => item.id)]
      );
      return res.status(200).json({
        worldId,
        level,
        objectives: objectives.map((objective) => ({
          ...objective,
          progress: progress.find((item) => item.objectiveId === objective.id) || null
        }))
      });
    } catch (error) {
      return sendError(res, error);
    }
  }

  async function story(req, res) {
    try {
      const { childId, child, level } = await childContext(req);
      const worldId = req.body?.worldId;
      await accessibleWorld(childId, worldId);
      const objectives = await objectivesFor(worldId, level);
      const [progress] = await pool.execute(
        `SELECT objective_id AS objectiveId, mastery_percentage AS masteryPercentage,
                is_mastered AS isMastered, incorrect_answers AS incorrectAnswers,
                correct_answers AS correctAnswers
         FROM child_objective_progress
         WHERE child_id=? AND objective_id IN (${objectives.map(() => '?').join(',')})`,
        [childId, ...objectives.map((item) => item.id)]
      );
      const weakTopics = progress
        .filter((item) => !item.isMastered &&
          (Number(item.incorrectAnswers) > Number(item.correctAnswers) ||
           Number(item.masteryPercentage) < 70))
        .map((item) => item.objectiveId);
      const masteredTopics = progress
        .filter((item) => Boolean(item.isMastered))
        .map((item) => item.objectiveId);

      const result = await storyService.generateStory({
        worldId,
        level,
        helperLanguage: helperLanguage(req.body, child),
        objectives,
        weakTopics,
        masteredTopics
      });
      return res.status(200).json(result);
    } catch (error) {
      return sendError(res, error);
    }
  }

  async function explanation(req, res) {
    try {
      const { childId, child, level } = await childContext(req);
      const worldId = req.body?.worldId;
      const objectiveId = req.body?.objectiveId;
      await accessibleWorld(childId, worldId);
      if (typeof objectiveId !== 'string' || !/^[a-z0-9-]{1,64}$/.test(objectiveId)) {
        fail('INVALID_OBJECTIVE', 'Identifiant d’objectif invalide');
      }

      const [[row]] = await pool.execute(
        `SELECT id, title, category, description
         FROM world_objectives
         WHERE id=? AND world_id=? AND english_level=? AND active=TRUE`,
        [objectiveId, worldId, level]
      );
      if (!row) fail('NOT_FOUND', 'Objectif introuvable pour ce profil');
      try {
        validateObjective(row, worldId, level);
      } catch (error) {
        fail(
          'OBJECTIVE_CATALOG_ALIGNMENT_REQUIRED',
          'Le catalogue MySQL doit être aligné avec le thème du monde avant d’activer cette activité.'
        );
      }

      const [attempts] = await pool.execute(
        `SELECT g.question, g.options, g.correct_option_id AS correctOptionId,
                qa.selected_option_id AS selectedOptionId
         FROM question_attempts qa
         JOIN generated_questions g
           ON g.id=qa.question_id AND g.child_id=qa.child_id
         WHERE qa.child_id=? AND g.objective_id=? AND g.world_id=?
           AND g.english_level=? AND qa.is_correct=FALSE
         ORDER BY qa.answered_at DESC
         LIMIT 6`,
        [childId, objectiveId, worldId, level]
      );

      const recentErrors = attempts.map((attempt) => {
        const options = parseOptions(attempt.options);
        const selected = options.find((option) => option.id === attempt.selectedOptionId);
        const correct = options.find((option) => option.id === attempt.correctOptionId);
        if (!selected || !correct ||
            typeof selected.label !== 'string' || typeof correct.label !== 'string') return null;
        return {
          question: attempt.question,
          studentAnswer: selected.label,
          correctAnswer: correct.label
        };
      }).filter(Boolean);

      if (!recentErrors.length) {
        fail('NO_RECENT_ERRORS', 'Aucune erreur récente enregistrée pour cet objectif');
      }

      const result = await explanationService.generateExplanation({
        worldId,
        level,
        helperLanguage: helperLanguage(req.body, child),
        objective: row,
        recentErrors
      });
      return res.status(200).json(result);
    } catch (error) {
      return sendError(res, error);
    }
  }

  return { topics, story, explanation };
}

const pool = require('../config/db');
const childModel = require('../models/child.model');
const progressModel = require('../models/progress.model');
const storyService = require('../services/story.service');
const explanationService = require('../services/explanation.service');

const controller = createAdaptiveLumiController({
  pool,
  childModel,
  progressModel,
  storyService,
  explanationService
});

module.exports = { ...controller, createAdaptiveLumiController };
