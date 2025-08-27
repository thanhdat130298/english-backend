const Suggestion = require('../models/Suggestion');
const Vocabulary = require('../models/Vocabulary');

// GET /api/suggestions
exports.getSuggestions = async (req, res) => {
  try {
    const { topic } = req.query;
    const userId = req.user._id;

    // Build query
    let query = {};
    if (topic) {
      query.topic = topic.toLowerCase();
    }

    // Get suggestions
    const suggestions = await Suggestion.find(query).limit(20);

    // Transform response
    const transformedSuggestions = suggestions.map(suggestion => ({
      id: suggestion._id,
      topic: suggestion.topic,
      word: suggestion.word,
      translation: suggestion.translation
    }));

    res.json(transformedSuggestions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch suggestions', message: error.message });
  }
};

// POST /api/suggestions/add
exports.addSuggestionToVocabulary = async (req, res) => {
  try {
    const { word, topic } = req.body;
    const userId = req.user._id;

    // Validation
    if (!word || !topic) {
      return res.status(400).json({ error: 'Word and topic are required' });
    }

    // Find suggestion
    const suggestion = await Suggestion.findOne({ 
      word: word.trim(), 
      topic: topic.toLowerCase() 
    });

    if (!suggestion) {
      return res.status(404).json({ error: 'Suggestion not found' });
    }

    // Check if word already exists in user's vocabulary
    const existingVocab = await Vocabulary.findOne({ 
      userId, 
      word: suggestion.word 
    });

    if (existingVocab) {
      return res.status(409).json({ error: 'Word already exists in your vocabulary' });
    }

    // Add to user's vocabulary
    const vocabulary = new Vocabulary({
      userId,
      word: suggestion.word,
      translation: suggestion.translation,
      topic: suggestion.topic,
      notes: null,
      favorite: false
    });

    await vocabulary.save();

    res.status(201).json({
      id: vocabulary._id,
      userId: vocabulary.userId,
      word: vocabulary.word,
      translation: vocabulary.translation,
      notes: vocabulary.notes,
      topic: vocabulary.topic,
      favorite: vocabulary.favorite,
      createdAt: vocabulary.createdAt,
      updatedAt: vocabulary.updatedAt
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add suggestion to vocabulary', message: error.message });
  }
};
