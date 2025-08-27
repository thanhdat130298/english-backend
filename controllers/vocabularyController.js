const Vocabulary = require('../models/Vocabulary');
const translateService = require('../services/translateService');

// POST /api/vocab
exports.createVocabulary = async (req, res) => {
  try {
    const { word, translation, notes, topic } = req.body;
    const userId = req.user._id;

    // Validation
    if (!word || !translation) {
      return res.status(400).json({ error: 'Word and translation are required' });
    }

    // Check if word already exists for this user
    const existingVocab = await Vocabulary.findOne({ userId, word: word.trim() });
    if (existingVocab) {
      return res.status(409).json({ error: 'Word already exists in your vocabulary' });
    }

    const vocabulary = new Vocabulary({
      userId,
      word: word.trim(),
      translation: translation.trim(),
      notes: notes?.trim() || null,
      topic: topic?.trim() || null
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
    res.status(500).json({ error: 'Failed to create vocabulary', message: error.message });
  }
};

// GET /api/vocab
exports.getVocabulary = async (req, res) => {
  try {
    const userId = req.user._id;
    const { page = 1, limit = 10, search, topic, favorite, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;

    // Build query
    let query = { userId };
    
    if (search) {
      query.$or = [
        { word: { $regex: search, $options: 'i' } },
        { translation: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (topic) {
      query.topic = topic;
    }
    
    if (favorite !== undefined) {
      query.favorite = favorite === 'true';
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Execute query with pagination
    const vocabList = await Vocabulary.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Get total count for pagination
    const total = await Vocabulary.countDocuments(query);

    // Transform response
    const transformedVocab = vocabList.map(vocab => ({
      id: vocab._id,
      userId: vocab.userId,
      word: vocab.word,
      translation: vocab.translation,
      notes: vocab.notes,
      topic: vocab.topic,
      favorite: vocab.favorite,
      createdAt: vocab.createdAt,
      updatedAt: vocab.updatedAt
    }));

    res.json({
      data: transformedVocab,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch vocabulary', message: error.message });
  }
};

// PUT /api/vocab/:id
exports.updateVocabulary = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const { word, translation, notes, topic, favorite } = req.body;

    // Find vocabulary and check ownership
    const vocabulary = await Vocabulary.findOne({ _id: id, userId });
    if (!vocabulary) {
      return res.status(404).json({ error: 'Vocabulary not found' });
    }

    // Check if word already exists (excluding current item)
    if (word && word !== vocabulary.word) {
      const existingVocab = await Vocabulary.findOne({ 
        userId, 
        word: word.trim(), 
        _id: { $ne: id } 
      });
      if (existingVocab) {
        return res.status(409).json({ error: 'Word already exists in your vocabulary' });
      }
    }

    // Update fields
    const updates = {};
    if (word !== undefined) updates.word = word.trim();
    if (translation !== undefined) updates.translation = translation.trim();
    if (notes !== undefined) updates.notes = notes?.trim() || null;
    if (topic !== undefined) updates.topic = topic?.trim() || null;
    if (favorite !== undefined) updates.favorite = favorite;

    const updatedVocabulary = await Vocabulary.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    res.json({
      id: updatedVocabulary._id,
      userId: updatedVocabulary.userId,
      word: updatedVocabulary.word,
      translation: updatedVocabulary.translation,
      notes: updatedVocabulary.notes,
      topic: updatedVocabulary.topic,
      favorite: updatedVocabulary.favorite,
      createdAt: updatedVocabulary.createdAt,
      updatedAt: updatedVocabulary.updatedAt
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update vocabulary', message: error.message });
  }
};

// DELETE /api/vocab/:id
exports.deleteVocabulary = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const vocabulary = await Vocabulary.findOneAndDelete({ _id: id, userId });
    if (!vocabulary) {
      return res.status(404).json({ error: 'Vocabulary not found' });
    }

    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete vocabulary', message: error.message });
  }
};

// POST /api/vocab/translate
exports.translateWord = async (req, res) => {
  try {
    const { word, sourceLang = 'EN', targetLang = 'VI', topic } = req.body;
    const userId = req.user._id;
    // Validation
    if (!word) {
      return res.status(400).json({ error: 'Word is required' });
    }

    const trimmedWord = word.trim().toLowerCase();

    // Check if word already exists in database
    const existingVocab = await Vocabulary.findOne({ 
      userId, 
      word: trimmedWord 
    });

    if (existingVocab) {
      // Return existing translation from database
      return res.json({
        word: existingVocab.word,
        translation: existingVocab.translation,
        source: 'database',
        id: existingVocab._id,
        notes: existingVocab.notes,
        topic: existingVocab.topic,
        favorite: existingVocab.favorite,
        createdAt: existingVocab.createdAt
      });
    }

    // If not in database, translate using DeepL API
    try {
      const translation = await translateService(trimmedWord, targetLang, sourceLang);
      
      // Save to database
      const newVocabulary = new Vocabulary({
        userId,
        word: trimmedWord,
        translation: translation.trim(),
        topic: topic?.trim() || null
      });

      await newVocabulary.save();
      
      // Return translation with database info
      res.status(201).json({
        word: newVocabulary.word,
        translation: newVocabulary.translation,
        source: 'deepl_api',
        id: newVocabulary._id,
        notes: newVocabulary.notes,
        topic: newVocabulary.topic,
        favorite: newVocabulary.favorite,
        createdAt: newVocabulary.createdAt
      });

    } catch (translateError) {
      console.error('Translation error in controller:', translateError.message);
      // If translation fails, return error
      res.status(500).json({ 
        error: 'Translation failed', 
        message: translateError.message 
      });
    }

  } catch (error) {
    res.status(500).json({ error: 'Failed to translate word', message: error.message });
  }
};
