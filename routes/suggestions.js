const express = require('express');
const router = express.Router();
const { getSuggestions, addSuggestionToVocabulary } = require('../controllers/suggestionController');
const auth = require('../middleware/auth');

// Tất cả routes đều cần authentication
router.use(auth);

// GET /api/suggestions
router.get('/', getSuggestions);

// POST /api/suggestions/add
router.post('/add', addSuggestionToVocabulary);

module.exports = router;
