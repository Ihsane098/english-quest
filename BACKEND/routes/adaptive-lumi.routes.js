'use strict';

const express = require('express');
const { rateLimit } = require('express-rate-limit');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');
const { createAdaptiveLumiController } = require('../controllers/adaptive-lumi.controller');
const pool = require('../config/db');
const childModel = require('../models/child.model');
const progressModel = require('../models/progress.model');
const storyService = require('../services/story.service');
const explanationService = require('../services/explanation.service');
const controller = createAdaptiveLumiController({
  pool, childModel, progressModel, storyService, explanationService
});

const router = express.Router();
const common = {
  windowMs: 60 * 60 * 1000,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Limite pédagogique atteinte. Réessaie plus tard.' }
};

router.use(authenticate, authorizeRoles('child'));
router.get('/topics', controller.topics);
router.post('/story', rateLimit({
  ...common,
  limit: 4,
  keyGenerator: (req) => 'adaptive-story-' + req.user.id
}), controller.story);
router.post('/explanation', rateLimit({
  ...common,
  limit: 10,
  keyGenerator: (req) => 'adaptive-explanation-' + req.user.id
}), controller.explanation);

module.exports = router;
