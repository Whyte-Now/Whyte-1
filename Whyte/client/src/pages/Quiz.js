import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Quiz = () => {
  const { subjectId, lessonId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    // Try to load quiz from localStorage first
    const savedQuiz = localStorage.getItem('currentQuiz');
    
    if (savedQuiz) {
      try {
        setQuiz(JSON.parse(savedQuiz));
        setLoading(false);
      } catch (err) {
        console.error('Error parsing saved quiz:', err);
        generateNewQuiz();
      }
    } else {
      generateNewQuiz();
    }
  }, [subjectId, lessonId]);
  
  const generateNewQuiz = async () => {
    try {
      setLoading(true);
      
      // Generate quiz questions
      const response = await api.ai.generateQuiz({
        subjectId,
        topic: lessonId ? `Lesson ${lessonId}` : 'General Knowledge',
        count: 5
      });
      
      // Get subject name
      const subjectData = await api.subjects.getSubject(subjectId);
      
      // Create quiz object
      const newQuiz = {
        subject: subjectData.name,
        lesson: lessonId ? `Lesson ${lessonId}` : 'General Knowledge',
        questions: response.questions
      };
      
      // Save to localStorage and state
      localStorage.setItem('currentQuiz', JSON.stringify(newQuiz));
      setQuiz(newQuiz);
      setLoading(false);
    } catch (err) {
      console.error('Error generating quiz:', err);
      setError('Failed to generate quiz. Please try again.');
      setLoading(false);
    }
  };
  
  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };
  
  const handleNextQuestion = async () => {
    if (!selectedAnswer) return;
    
    const currentQ = quiz.questions[currentQuestion];
    const isCorrect = selectedAnswer === currentQ.correctAnswer;
    
    if (isCorrect) {
      setScore(score + 1);
      setFeedback('Correct! ' + currentQ.explanation);
    } else {
      setFeedback(`Incorrect. The correct answer is "${currentQ.correctAnswer}". ${currentQ.explanation}`);
    }
    
    // If we have more questions, prepare for next question
    if (currentQuestion < quiz.questions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer('');
        setFeedback('');
      }, 3000);
    } else {
      // Quiz is complete
      setShowResult(true);
      
      // Update user progress if authenticated
      if (user && user._id) {
        try {
          await api.users.updateUser(user._id, {
            progress: {
              ...user.progress,
              [subjectId]: {
                ...user.progress?.[subjectId],
                quizzesTaken: (user.progress?.[subjectId]?.quizzesTaken || 0) + 1,
                lastQuizScore: Math.round((score / quiz.questions.length) * 100)
              }
            }
          });
        } catch (err) {
          console.error('Error updating progress:', err);
        }
      }
    }
  };
  
  const handleRetry = () => {
    setCurrentQuestion(0);
    setSelectedAnswer('');
    setScore(0);
    setShowResult(false);
    setFeedback('');
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
        <div className="text-red-500 text-xl mb-4">{error}</div>
        <button 
          onClick={() => navigate(`/classroom/${subjectId}`)} 
          className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600"
        >
          Return to Classroom
        </button>
      </div>
    );
  }
  
  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
        <div className="text-red-500 text-xl mb-4">No quiz questions available.</div>
        <button 
          onClick={generateNewQuiz} 
          className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 mb-4"
        >
          Generate New Quiz
        </button>
        <button 
          onClick={() => navigate(`/classroom/${subjectId}`)} 
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
        >
          Return to Classroom
        </button>
      </div>
    );
  }
  
  if (showResult) {
    const percentage = Math.round((score / quiz.questions.length) * 100);
    
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-8">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Quiz Results</h1>
            
            <div className="text-center mb-8">
              <div className="text-5xl font-bold mb-2">
                {percentage}%
              </div>
              <p className="text-xl text-gray-600">
                You scored {score} out of {quiz.questions.length} questions correctly
              </p>
            </div>
            
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Performance Summary</h2>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="mb-2"><span className="font-medium">Subject:</span> {quiz.subject}</p>
                <p className="mb-2"><span className="font-medium">Topic:</span> {quiz.lesson}</p>
                <p className="mb-4"><span className="font-medium">Date:</span> {new Date().toLocaleDateString()}</p>
                
                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${percentage >= 80 ? 'bg-green-500' : percentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                
                <p className="mt-2 text-sm text-gray-500 text-center">
                  {percentage >= 80 ? 'Excellent! You have a strong understanding of this topic.' :
                   percentage >= 60 ? 'Good job! You understand most of the concepts, but there\'s room for improvement.' :
                   'You might need more practice with this topic. Consider reviewing the material again.'}
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={handleRetry}
                className="px-6 py-3 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition duration-200"
              >
                Retry Quiz
              </button>
              <button
                onClick={() => navigate(`/classroom/${subjectId}`)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition duration-200"
              >
                Return to Classroom
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  const currentQ = quiz.questions[currentQuestion];
  
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-gray-800">{quiz.subject} Quiz</h1>
            <div className="text-sm text-gray-500">
              Question {currentQuestion + 1} of {quiz.questions.length}
            </div>
          </div>
          
          <div className="mb-8">
            <div className="h-2 bg-gray-200 rounded-full">
              <div 
                className="h-full bg-primary-500 rounded-full" 
                style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{currentQ.question}</h2>
            
            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <div 
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  className={`p-4 border rounded-lg cursor-pointer transition duration-200 ${selectedAnswer === option ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <div className="flex items-center">
                    <div className={`w-6 h-6 flex items-center justify-center rounded-full mr-3 ${selectedAnswer === option ? 'bg-primary-500 text-white' : 'bg-gray-200'}`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span>{option}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {feedback && (
            <div className={`p-4 rounded-lg mb-6 ${feedback.startsWith('Correct') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {feedback}
            </div>
          )}
          
          <div className="flex justify-between">
            <button
              onClick={() => navigate(`/classroom/${subjectId}`)}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Exit Quiz
            </button>
            
            <button
              onClick={handleNextQuestion}
              disabled={!selectedAnswer}
              className={`px-6 py-2 rounded-md ${!selectedAnswer ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-primary-500 text-white hover:bg-primary-600'}`}
            >
              {currentQuestion < quiz.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;