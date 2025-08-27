const ReviewProgress = require('../models/ReviewProgress');
const Vocabulary = require('../models/Vocabulary');

// GET /api/review/flashcards
exports.getFlashcards = async (req, res) => {
  try {
    const userId = req.user._id;
    const { limit = 10, topic } = req.query;

    // Build query for vocabulary
    let vocabQuery = { userId };
    if (topic) {
      vocabQuery.topic = topic;
    }

    // Get user's vocabulary
    const vocabularies = await Vocabulary.find(vocabQuery)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    // Transform to flashcard format
    const flashcards = vocabularies.map(vocab => ({
      vocabId: vocab._id,
      word: vocab.word,
      translation: vocab.translation
    }));

    res.json(flashcards);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch flashcards', message: error.message });
  }
};

// POST /api/review/progress
exports.updateReviewProgress = async (req, res) => {
  try {
    const { vocabId, correct, incorrect } = req.body;
    const userId = req.user._id;

    // Validation
    if (!vocabId) {
      return res.status(400).json({ error: 'VocabId is required' });
    }

    // Check if vocabulary exists and belongs to user
    const vocabulary = await Vocabulary.findOne({ _id: vocabId, userId });
    if (!vocabulary) {
      return res.status(404).json({ error: 'Vocabulary not found' });
    }

    // Find or create review progress
    let reviewProgress = await ReviewProgress.findOne({ userId, vocabId });

    if (!reviewProgress) {
      reviewProgress = new ReviewProgress({
        userId,
        vocabId,
        correctCount: 0,
        incorrectCount: 0
      });
    }

    // Update counts
    if (correct) {
      reviewProgress.correctCount += 1;
    }
    if (incorrect) {
      reviewProgress.incorrectCount += 1;
    }

    reviewProgress.lastReviewedAt = new Date();
    await reviewProgress.save();

    res.json({
      id: reviewProgress._id,
      userId: reviewProgress.userId,
      vocabId: reviewProgress.vocabId,
      correctCount: reviewProgress.correctCount,
      incorrectCount: reviewProgress.incorrectCount,
      lastReviewedAt: reviewProgress.lastReviewedAt,
      totalReviews: reviewProgress.totalReviews,
      accuracy: reviewProgress.accuracy
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update review progress', message: error.message });
  }
};

// GET /api/review/progress
exports.getReviewProgress = async (req, res) => {
  try {
    const userId = req.user._id;
    const { vocabId } = req.query;

    let query = { userId };
    if (vocabId) {
      query.vocabId = vocabId;
    }

    const progressList = await ReviewProgress.find(query)
      .populate('vocabId', 'word translation')
      .sort({ lastReviewedAt: -1 });

    const transformedProgress = progressList.map(progress => ({
      id: progress._id,
      userId: progress.userId,
      vocabId: progress.vocabId,
      correctCount: progress.correctCount,
      incorrectCount: progress.incorrectCount,
      lastReviewedAt: progress.lastReviewedAt,
      totalReviews: progress.totalReviews,
      accuracy: progress.accuracy,
      vocabulary: progress.vocabId
    }));

    res.json(transformedProgress);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch review progress', message: error.message });
  }
};
