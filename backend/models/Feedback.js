const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true
  },
  message: {
    type: String,
    required: [true, 'Please provide your feedback']
  },
  category: {
    type: String,
    enum: ['infrastructure', 'food', 'academic', 'staff', 'facilities', 'other'],
    required: [true, 'Please select a category']
  },
  rating: {
    type: Number,
    enum: [1, 2, 3, 4, 5],
    required: [true, 'Please provide a rating']
  },
  isAnonymous: {
    type: Boolean,
    default: false
  },
  submittedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  submittedByRole: {
    type: String,
    enum: ['student', 'teacher'],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Feedback', feedbackSchema);
