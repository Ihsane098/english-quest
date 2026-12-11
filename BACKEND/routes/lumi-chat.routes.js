'use strict';

const express = require('express');
const { replyToLumi } = require('../controllers/lumi-chat.controller');
const { lumiChatLimiter } = require('../middleware/rate-limit.middleware');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');

const router = express.Router();

// Demo locale explicite uniquement. En production, authentification enfant obligatoire.
if (process.env.LUMI_CHAT_DEMO_MODE !== 'true') {
  router.use(authenticate, authorizeRoles('child'));
}

router.post('/', lumiChatLimiter, replyToLumi);
module.exports = router;
