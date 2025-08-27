const express = require('express');
const router = express.Router();
const { getCurrentUser, updateCurrentUser } = require('../controllers/userController');
const auth = require('../middleware/auth');

// Tất cả routes đều cần authentication
router.use(auth);

// GET /api/user/me
router.get('/me', getCurrentUser);

// PUT /api/user/me
router.put('/me', updateCurrentUser);

module.exports = router;
