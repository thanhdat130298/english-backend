const express = require('express');
const router = express.Router();
const { 
  getFlashcards, 
  updateReviewProgress, 
  getReviewProgress 
} = require('../controllers/reviewController');
const auth = require('../middleware/auth');

// Tất cả routes đều cần authentication
router.use(auth);

// GET /api/review/flashcards
router.get('/flashcards', getFlashcards);

// POST /api/review/progress
router.post('/progress', updateReviewProgress);

// GET /api/review/progress
router.get('/progress', getReviewProgress);

module.exports = router;
