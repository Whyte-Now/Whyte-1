const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a subject name'],
    trim: true,
    unique: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description']
  },
  grade: [{
    type: String,
    required: [true, 'Please specify grade levels'],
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
    ]
  }],
  icon: {
    type: String,
    default: 'default-subject.svg'
  },
  color: {
    type: String,
    default: '#3B82F6' // Blue
  },
  chapters: [{
    title: {
      type: String,
      required: true
    },
    description: {
      type: String
    },
    lessons: [{
      title: {
        type: String,
        required: true
      },
      content: {
        type: String,
        required: true
      },
      resources: [{
        type: {
          type: String,
          enum: ['video', 'pdf', 'quiz', 'exercise'],
          required: true
        },
        title: {
          type: String,
          required: true
        },
        url: {
          type: String
        },
        content: {
          type: String
        }
      }]
    }]
  }],
  tutors: [{
    name: {
      type: String,
      required: true
    },
    description: {
      type: String
    },
    avatar: {
      type: String
    },
    specialization: {
      type: String
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Subject', SubjectSchema);