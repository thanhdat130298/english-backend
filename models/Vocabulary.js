const mongoose = require('mongoose');

const vocabularySchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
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
  },
  notes: { 
    type: String, 
    default: null,
    trim: true
  },
  topic: { 
    type: String, 
    default: null,
    trim: true
  },
  favorite: { 
    type: Boolean, 
    default: false 
  }
}, {
  timestamps: true // Tự động tạo createdAt và updatedAt
});

// Index để tối ưu query
vocabularySchema.index({ userId: 1, word: 1 }, { unique: true });
vocabularySchema.index({ userId: 1, topic: 1 });
vocabularySchema.index({ userId: 1, favorite: 1 });

module.exports = mongoose.model('Vocabulary', vocabularySchema);
