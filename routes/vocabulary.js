const express = require('express');
const router = express.Router();
const {
  createVocabulary,
  getVocabulary,
  updateVocabulary,
  deleteVocabulary,
  translateWord
} = require('../controllers/vocabularyController');
const auth = require('../middleware/auth');

// Tất cả routes đều cần authentication
router.use(auth);

// POST /api/vocab
router.post('/', createVocabulary);

// GET /api/vocab
router.get('/', getVocabulary);

// PUT /api/vocab/:id
router.put('/:id', updateVocabulary);

// DELETE /api/vocab/:id
router.delete('/:id', deleteVocabulary);

// POST /api/vocab/translate
router.post('/translate', translateWord);

module.exports = router;
