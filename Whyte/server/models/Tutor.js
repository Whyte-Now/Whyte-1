const mongoose = require('mongoose');

const TutorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a tutor name'],
    trim: true,
    unique: true
  },
  avatar: {
    type: String,
    default: 'default-tutor.svg'
  },
  personality: {
    type: String,
    required: [true, 'Please provide a personality description']
  },
  specialization: {
    type: String,
    required: [true, 'Please provide a specialization']
  },
  subjects: [{
    type: String,
    enum: ['math', 'science', 'english', 'social-studies', 'history', 'geography', 'computer-science']
  }],
  gradeRange: {
    min: {
      type: String,
      enum: [
        'Kindergarten',
        '1st Grade',
        '2nd Grade',
        '3rd Grade',
        '4th Grade',
        '5th Grade',
        '6th Grade',
        '7th Grade',
        '8th Grade',
        '9th Grade',
        '10th Grade',
        '11th Grade',
        '12th Grade'
      ],
      required: true
    },
    max: {
      type: String,
      enum: [
        'Kindergarten',
        '1st Grade',
        '2nd Grade',
        '3rd Grade',
        '4th Grade',
        '5th Grade',
        '6th Grade',
        '7th Grade',
        '8th Grade',
        '9th Grade',
        '10th Grade',
        '11th Grade',
        '12th Grade'
      ],
      required: true
    }
  },
  languages: [{
    type: String,
    enum: ['english', 'hindi'],
    default: ['english']
  }],
  promptTemplate: {
    type: String,
    required: [true, 'Please provide a prompt template']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Tutor', TutorSchema);