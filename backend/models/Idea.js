const mongoose = require('mongoose');

const ideaSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add an idea title'],
      trim: true
    },
    normalizedTitle: {
      type: String,
      lowercase: true,
      trim: true
    },
    problemStatement: {
      type: String,
      required: [true, 'Please add a problem statement'],
      trim: true
    },
    normalizedProblem: {
      type: String,
      lowercase: true,
      trim: true
    },
    domain: {
      type: String,
      required: [true, 'Please specify a domain'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please add a detailed description'],
      trim: true
    },
    technologies: {
      type: [String],
      default: []
    },
    expectedImpact: {
      type: String,
      required: [true, 'Please add expected impact'],
      trim: true
    },
    status: {
      type: String,
      enum: ['Submitted', 'Under Review', 'Approved', 'Prototype', 'Implemented'],
      default: 'Submitted'
    },
    voteCount: {
      type: Number,
      default: 0
    },
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Pre-save hook to populate normalized fields for duplicate checking
ideaSchema.pre('save', function () {
  if (this.title) {
    this.normalizedTitle = this.title.toLowerCase().replace(/[^a-z0-9]/g, '');
  }
  if (this.problemStatement) {
    this.normalizedProblem = this.problemStatement.toLowerCase().replace(/[^a-z0-9]/g, '');
  }
});

const Idea = mongoose.model('Idea', ideaSchema);

module.exports = Idea;
