const { Configuration, OpenAIApi } = require('openai');

// Initialize OpenAI configuration
const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

/**
 * Generate AI tutor response based on conversation history and tutor personality
 * @param {Array} messages - Array of conversation messages
 * @param {Object} tutor - Tutor object with personality and prompt template
 * @param {String} language - Preferred language (english or hindi)
 * @returns {Promise<String>} - AI generated response
 */
exports.generateTutorResponse = async (messages, tutor, language = 'english') => {
  try {
    // Format conversation history for the API
    const formattedMessages = [
      {
        role: 'system',
        content: tutor.promptTemplate
          .replace('{{PERSONALITY}}', tutor.personality)
          .replace('{{SPECIALIZATION}}', tutor.specialization)
          .replace('{{LANGUAGE}}', language)
      },
      ...messages.map(msg => ({
        role: msg.isUser ? 'user' : 'assistant',
        content: msg.content
      }))
    ];

    // Call OpenAI API
    const response = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: formattedMessages,
      max_tokens: 500,
      temperature: 0.7,
    });

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error generating AI response:', error);
    throw new Error('Failed to generate AI response. Please try again.');
  }
};

/**
 * Generate quiz questions based on subject and topic
 * @param {String} subject - Subject name
 * @param {String} topic - Topic name
 * @param {String} grade - Grade level
 * @param {Number} count - Number of questions to generate
 * @param {String} language - Preferred language (english or hindi)
 * @returns {Promise<Array>} - Array of quiz questions
 */
exports.generateQuizQuestions = async (subject, topic, grade, count = 5, language = 'english') => {
  try {
    const prompt = `Generate ${count} multiple-choice quiz questions about ${topic} for ${subject} at ${grade} level. Each question should have 4 options with one correct answer. Format the response as a JSON array of objects, each with 'question', 'options' (array of 4 strings), and 'correctAnswer' (index of correct option). The questions should be in ${language}.`;

    const response = await openai.createCompletion({
      model: 'text-davinci-003',
      prompt,
      max_tokens: 1000,
      temperature: 0.7,
    });

    const result = response.data.choices[0].text.trim();
    return JSON.parse(result);
  } catch (error) {
    console.error('Error generating quiz questions:', error);
    throw new Error('Failed to generate quiz questions. Please try again.');
  }
};

/**
 * Analyze student's answer and provide feedback
 * @param {String} question - The question asked
 * @param {String} correctAnswer - The correct answer
 * @param {String} studentAnswer - Student's submitted answer
 * @param {String} subject - Subject name
 * @param {String} grade - Grade level
 * @param {String} language - Preferred language (english or hindi)
 * @returns {Promise<Object>} - Analysis and feedback
 */
exports.analyzeStudentAnswer = async (question, correctAnswer, studentAnswer, subject, grade, language = 'english') => {
  try {
    const prompt = `Question: ${question}\nCorrect Answer: ${correctAnswer}\nStudent's Answer: ${studentAnswer}\n\nAnalyze the student's answer for this ${subject} question at ${grade} level. Determine if it's correct or incorrect. If incorrect, explain what went wrong and provide helpful guidance. If correct, provide positive reinforcement. Format the response in ${language} as a JSON object with 'isCorrect' (boolean), 'feedback' (string), and 'explanation' (string).`;

    const response = await openai.createCompletion({
      model: 'text-davinci-003',
      prompt,
      max_tokens: 500,
      temperature: 0.3,
    });

    const result = response.data.choices[0].text.trim();
    return JSON.parse(result);
  } catch (error) {
    console.error('Error analyzing student answer:', error);
    throw new Error('Failed to analyze answer. Please try again.');
  }
};