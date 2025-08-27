const mongoose = require('mongoose');

const reviewProgressSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  vocabId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Vocabulary', 
    required: true 
  },
  correctCount: { 
    type: Number, 
    default: 0 
  },
  incorrectCount: { 
    type: Number, 
    default: 0 
  },
  lastReviewedAt: { 
    type: Date, 
    default: Date.now 
  }
}, {
  timestamps: true
});

// Index để tối ưu query
reviewProgressSchema.index({ userId: 1, vocabId: 1 }, { unique: true });
reviewProgressSchema.index({ userId: 1, lastReviewedAt: 1 });

// Virtual field để tính tổng số lần review
reviewProgressSchema.virtual('totalReviews').get(function() {
  return this.correctCount + this.incorrectCount;
});

// Virtual field để tính accuracy
reviewProgressSchema.virtual('accuracy').get(function() {
  const total = this.correctCount + this.incorrectCount;
  return total > 0 ? (this.correctCount / total * 100).toFixed(2) : 0;
});

// Đảm bảo virtual fields được include trong JSON
reviewProgressSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('ReviewProgress', reviewProgressSchema);
