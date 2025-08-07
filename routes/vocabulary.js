const express = require('express');
const router = express.Router();
const {
  getVocabulary,
  addVocabulary,
  deleteVocabulary
} = require('../controllers/vocabularyController');

router.get('/', getVocabulary);
router.post('/', addVocabulary);
router.delete('/:id', deleteVocabulary);

module.exports = router;
