const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

const {
  getTutorResponse,
  generateQuiz,
  analyzeAnswer
} = require('../controllers/ai');

router.post('/tutor-response', protect, getTutorResponse);
router.post('/generate-quiz', protect, generateQuiz);
router.post('/analyze-answer', protect, analyzeAnswer);

module.exports = router;