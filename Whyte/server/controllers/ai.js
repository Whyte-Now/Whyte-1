const Tutor = require('../models/Tutor');
const aiService = require('../services/aiService');

// @desc    Get AI tutor response
// @route   POST /api/ai/tutor-response
// @access  Private
exports.getTutorResponse = async (req, res, next) => {
  try {
    const { tutorId, messages, language } = req.body;

    // Validate request
    if (!tutorId || !messages || !Array.isArray(messages)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide tutorId and messages array'
      });
    }

    // Find tutor
    const tutor = await Tutor.findById(tutorId);
    if (!tutor) {
      return res.status(404).json({
        success: false,
        error: 'Tutor not found'
      });
    }

    // Check if tutor supports the requested language
    const preferredLanguage = language || req.user.preferredLanguage || 'english';
    if (!tutor.languages.includes(preferredLanguage)) {
      return res.status(400).json({
        success: false,
        error: `Tutor does not support ${preferredLanguage} language`
      });
    }

    // Generate response
    const response = await aiService.generateTutorResponse(
      messages,
      tutor,
      preferredLanguage
    );

    res.status(200).json({
      success: true,
      data: {
        response,
        tutor: {
          name: tutor.name,
          avatar: tutor.avatar
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Generate quiz questions
// @route   POST /api/ai/generate-quiz
// @access  Private
exports.generateQuiz = async (req, res, next) => {
  try {
    const { subject, topic, count, language } = req.body;

    // Validate request
    if (!subject || !topic) {
      return res.status(400).json({
        success: false,
        error: 'Please provide subject and topic'
      });
    }

    const preferredLanguage = language || req.user.preferredLanguage || 'english';
    const questionCount = count || 5;

    // Generate quiz questions
    const questions = await aiService.generateQuizQuestions(
      subject,
      topic,
      req.user.grade,
      questionCount,
      preferredLanguage
    );

    res.status(200).json({
      success: true,
      data: questions
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Analyze student answer
// @route   POST /api/ai/analyze-answer
// @access  Private
exports.analyzeAnswer = async (req, res, next) => {
  try {
    const { question, correctAnswer, studentAnswer, subject, language } = req.body;

    // Validate request
    if (!question || !correctAnswer || !studentAnswer || !subject) {
      return res.status(400).json({
        success: false,
        error: 'Please provide question, correctAnswer, studentAnswer, and subject'
      });
    }

    const preferredLanguage = language || req.user.preferredLanguage || 'english';

    // Analyze student answer
    const analysis = await aiService.analyzeStudentAnswer(
      question,
      correctAnswer,
      studentAnswer,
      subject,
      req.user.grade,
      preferredLanguage
    );

    res.status(200).json({
      success: true,
      data: analysis
    });
  } catch (err) {
    next(err);
  }
};