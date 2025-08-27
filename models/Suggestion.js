const mongoose = require('mongoose');

const suggestionSchema = new mongoose.Schema({
  topic: { 
    type: String, 
    required: true,
    trim: true,
    lowercase: true
  },
  word: { 
    type: String, 
    required: true,
    trim: true
  },
  translation: { 
    type: String, 
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

// Index để tối ưu query
suggestionSchema.index({ topic: 1, word: 1 }, { unique: true });
suggestionSchema.index({ topic: 1 });

module.exports = mongoose.model('Suggestion', suggestionSchema);
