'use strict';

const express = require('express');
const { replyToLumi } = require('../controllers/lumi-chat.controller');
const { lumiChatLimiter } = require('../middleware/rate-limit.middleware');
const authenticate = require('../middleware/auth.middleware');
const authorizeRoles = require('../middleware/role.middleware');

const router = express.Router();

// Le bypass est reserve a la demo locale.
// En production, ou si REQUIRE_AUTH=true, un JWT enfant reste obligatoire.
const isLocalDemo =
  process.env.LUMI_CHAT_DEMO_MODE === 'true' &&
  process.env.LUMI_CHAT_REQUIRE_AUTH !== 'true' &&
  process.env.NODE_ENV !== 'production';

if (isLocalDemo) {
  console.warn('[Lumi Chat] Mode demo local actif : JWT non requis.');
} else {
  router.use(authenticate, authorizeRoles('child'));
}

router.post('/', lumiChatLimiter, replyToLumi);

module.exports = router;
