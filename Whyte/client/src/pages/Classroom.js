import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Classroom = () => {
  const { subject, chapterId, lessonId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState(user?.preferredLanguage?.toLowerCase() || 'english'); // 'english' or 'hindi'
  const messagesEndRef = useRef(null);
  
  const [subjectData, setSubjectData] = useState(null);
  const [chapter, setChapter] = useState(null);
  const [lesson, setLesson] = useState(null);
  const [tutor, setTutor] = useState(null);
  const [error, setError] = useState(null);

  // Subject information
  const subjectInfo = {
    math: {
      name: 'Math',
      icon: '📐',
      color: 'bg-blue-500',
      tutorName: 'Dr. Mathew',
      description: 'Expert in mathematics with specialization in algebra, calculus, and geometry.',
    },
    science: {
      name: 'Science',
      icon: '🔬',
      color: 'bg-green-500',
      tutorName: 'Dr. Sharma',
      description: 'Specialized in physics, chemistry, and biology with 10+ years of teaching experience.',
    },
    english: {
      name: 'English',
      icon: '📚',
      color: 'bg-yellow-500',
      tutorName: 'Ms. Elizabeth',
      description: 'Literature expert with focus on grammar, comprehension, and creative writing.',
    },
    'social-studies': {
      name: 'Social Studies',
      icon: '🌍',
      color: 'bg-red-500',
      tutorName: 'Prof. Singh',
      description: 'Specialized in civics, economics, and political science.',
    },
    history: {
      name: 'History',
      icon: '🏛️',
      color: 'bg-purple-500',
      tutorName: 'Dr. Gupta',
      description: 'Expert in Indian and world history with focus on ancient civilizations.',
    },
    geography: {
      name: 'Geography',
      icon: '🗺️',
      color: 'bg-indigo-500',
      tutorName: 'Prof. Kumar',
      description: 'Specialized in physical, human, and environmental geography.',
    },
    'computer-science': {
      name: 'Computer Science',
      icon: '💻',
      color: 'bg-teal-500',
      tutorName: 'Mr. Patel',
      description: 'Expert in programming, algorithms, and computer fundamentals.',
    },
  };

  const currentSubject = subjectInfo[subject] || {
    name: 'Unknown Subject',
    icon: '❓',
    color: 'bg-gray-500',
    tutorName: 'AI Tutor',
    description: 'Subject information not available.',
  };

  // Scroll to bottom of messages
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Fetch subject, chapter, lesson and tutor data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch subject data
        const subjectResponse = await api.subjects.getSubject(subject);
        setSubjectData(subjectResponse);
        
        // Find the current chapter and lesson if IDs are provided
        if (chapterId && subjectResponse.chapters) {
          const currentChapter = subjectResponse.chapters.find(c => c._id === chapterId);
          if (currentChapter) {
            setChapter(currentChapter);
            
            if (lessonId && currentChapter.lessons) {
              const currentLesson = currentChapter.lessons.find(l => l._id === lessonId);
              if (currentLesson) {
                setLesson(currentLesson);
              }
            }
          }
        }
        
        // If subject has tutors, fetch the first tutor
        if (subjectResponse.tutors && subjectResponse.tutors.length > 0) {
          const tutorResponse = await api.tutors.getTutor(subjectResponse.tutors[0]);
          setTutor(tutorResponse);
          
          // Set welcome message from tutor
          const welcomeMessage = {
            id: 1,
            sender: 'ai',
            text: language === 'english'
              ? `Hello! I'm ${tutorResponse.name}, your AI tutor for ${subjectResponse.name}. How can I help you today?`
              : `नमस्ते! मैं ${tutorResponse.name} हूँ, ${subjectResponse.name} के लिए आपका AI शिक्षक। आज मैं आपकी कैसे मदद कर सकता हूँ?`,
            timestamp: new Date(),
          };
          setMessages([welcomeMessage]);
        } else {
          // Fallback to mock data if no tutor is available
          const welcomeMessage = {
            id: 1,
            sender: 'ai',
            text: language === 'english'
              ? `Hello! I'm ${currentSubject.tutorName}, your AI tutor for ${currentSubject.name}. How can I help you today?`
              : `नमस्ते! मैं ${currentSubject.tutorName} हूँ, ${currentSubject.name} के लिए आपका AI शिक्षक। आज मैं आपकी कैसे मदद कर सकता हूँ?`,
            timestamp: new Date(),
          };
          setMessages([welcomeMessage]);
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Error fetching classroom data:', err);
        setError(err.message || 'Failed to load classroom data');
        setLoading(false);
      }
    };
    
    fetchData();
  }, [subject, chapterId, lessonId, language]);

  const handleSendMessage = async () => {
    if (inputMessage.trim() === '' || loading) return;

    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      // If we have a tutor, use the AI API
      if (tutor && tutor._id) {
        const apiMessages = messages.concat(userMessage).map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.text
        }));
        
        const response = await api.ai.getTutorResponse({
          tutorId: tutor._id,
          messages: apiMessages,
          language: user?.preferredLanguage || 'English'
        });
        
        const aiResponse = {
          id: messages.length + 2,
          sender: 'ai',
          text: response.message,
          timestamp: new Date(),
        };
        
        setMessages(prev => [...prev, aiResponse]);
      } else {
        // Fallback to mock response if no tutor is available
        setTimeout(() => {
          const aiResponse = {
            id: messages.length + 2,
            sender: 'ai',
            text: generateAIResponse(inputMessage, language),
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, aiResponse]);
        }, 1000);
      }
    } catch (err) {
      console.error('Error getting AI response:', err);
      const errorResponse = {
        id: messages.length + 2,
        sender: 'ai',
        text: 'Sorry, I encountered an error processing your request. Please try again later.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleRecording = () => {
    // This would be replaced with actual speech recognition API
    setIsRecording(!isRecording);
    
    if (!isRecording) {
      // Simulate speech recognition
      setTimeout(() => {
        setInputMessage('Can you explain the concept of ' + 
          (subject === 'math' ? 'quadratic equations' : 
           subject === 'science' ? 'photosynthesis' : 
           subject === 'english' ? 'passive voice' : 
           'the topic we discussed last time'));
        setIsRecording(false);
      }, 3000);
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'english' ? 'hindi' : 'english');
  };
  
  const handleGenerateQuiz = async () => {
    try {
      setLoading(true);
      
      // Generate quiz questions
      const quiz = await api.ai.generateQuiz({
        subjectId: subjectData?._id || subject,
        topic: lesson?.title || currentSubject.name,
        count: 5
      });
      
      // Store quiz in local storage and navigate to quiz page
      localStorage.setItem('currentQuiz', JSON.stringify({
        subject: subjectData?.name || currentSubject.name,
        lesson: lesson?.title || 'General Knowledge',
        questions: quiz.questions
      }));
      
      // Navigate to quiz page with lesson ID if available
      if (lesson && lesson._id) {
        navigate(`/quiz/${subjectData?._id || subject}/${lesson._id}`);
      } else {
        navigate(`/quiz/${subjectData?._id || subject}`);
      }
      
    } catch (err) {
      console.error('Error generating quiz:', err);
      setError('Failed to generate quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Simple AI response generator for demo purposes
  const generateAIResponse = (message, lang) => {
    const lowerMessage = message.toLowerCase();
    
    if (lang === 'hindi') {
      if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('नमस्ते')) {
        return 'नमस्ते! आज मैं आपकी कैसे मदद कर सकता हूँ?';
      } else if (lowerMessage.includes('thank') || lowerMessage.includes('धन्यवाद')) {
        return 'आपका स्वागत है! क्या आप कुछ और जानना चाहते हैं?';
      } else if (subject === 'math' && (lowerMessage.includes('equation') || lowerMessage.includes('समीकरण'))) {
        return 'द्विघात समीकरण का सामान्य रूप ax² + bx + c = 0 होता है, जहां a, b, और c संख्याएँ हैं और a ≠ 0। इसे हल करने के लिए, हम क्वाड्रेटिक फॉर्मूला का उपयोग कर सकते हैं: x = [-b ± √(b² - 4ac)] / 2a';
      } else {
        return 'यह एक दिलचस्प प्रश्न है। क्या आप अधिक विस्तार से बता सकते हैं कि आप क्या जानना चाहते हैं?';
      }
    } else { // English responses
      if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        return 'Hello! How can I help you today?';
      } else if (lowerMessage.includes('thank')) {
        return 'You\'re welcome! Is there anything else you\'d like to know?';
      } else if (subject === 'math' && lowerMessage.includes('equation')) {
        return 'A quadratic equation has the general form ax² + bx + c = 0, where a, b, and c are numbers and a ≠ 0. To solve it, we can use the quadratic formula: x = [-b ± √(b² - 4ac)] / 2a';
      } else if (subject === 'science' && lowerMessage.includes('photosynthesis')) {
        return 'Photosynthesis is the process by which green plants and some other organisms use sunlight to synthesize foods with carbon dioxide and water. It involves the green pigment chlorophyll and generates oxygen as a byproduct. The simplified equation is: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂';
      } else if (subject === 'english' && lowerMessage.includes('passive voice')) {
        return 'In passive voice, the subject of the sentence receives the action instead of performing it. For example, active voice: "The cat chased the mouse." Passive voice: "The mouse was chased by the cat." Passive voice is formed using a form of the verb "to be" plus the past participle of the main verb.';
      } else {
        return 'That\'s an interesting question. Could you provide more details about what you\'d like to learn?';
      }
    }
  };

  // Display loading spinner while fetching data
  if (loading && messages.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }
  
  // Display error message if there's an error
  if (error && messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <div className="text-red-500 text-xl mb-4">{error}</div>
        <button 
          onClick={() => navigate('/dashboard')} 
          className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className={`${currentSubject.color} text-white p-4`}>
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <span className="text-3xl mr-3">{currentSubject.icon}</span>
            <div>
              <h1 className="text-2xl font-bold">{subjectData?.name || currentSubject.name}</h1>
              <p className="text-sm opacity-80">Tutor: {tutor?.name || currentSubject.tutorName}</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <button 
              onClick={handleGenerateQuiz}
              className="bg-white text-gray-800 px-3 py-1 rounded-md text-sm font-medium hover:bg-gray-100 transition duration-200"
              disabled={loading}
            >
              Take Quiz
            </button>
            <button 
              onClick={toggleLanguage}
              className="bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-1 rounded-md text-sm font-medium transition duration-200"
            >
              {language === 'english' ? 'हिंदी में बदलें' : 'Switch to English'}
            </button>
            <Link 
              to="/dashboard"
              className="bg-white text-gray-800 px-3 py-1 rounded-md text-sm font-medium hover:bg-gray-100 transition duration-200"
            >
              Exit Classroom
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 bg-white border-r border-gray-200 p-4">
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">About This Tutor</h2>
            <p className="text-gray-600 text-sm">{currentSubject.description}</p>
          </div>
          
          <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Chapters</h2>
          <ul className="space-y-2">
            {subjectData && subjectData.chapters ? (
              subjectData.chapters.map((chap) => (
                <li key={chap._id}>
                  <div className="mb-2">
                    <Link 
                      to={`/classroom/${subject}/${chap._id}`}
                      className={`text-purple-600 hover:underline text-sm font-medium ${chap._id === chapterId ? 'font-bold' : ''}`}
                    >
                      {chap.title}
                    </Link>
                  </div>
                  
                  {chap._id === chapterId && chap.lessons && chap.lessons.length > 0 && (
                    <ul className="pl-4 space-y-1 border-l-2 border-gray-200">
                      {chap.lessons.map((les) => (
                        <li key={les._id}>
                          <Link 
                            to={`/classroom/${subject}/${chap._id}/${les._id}`}
                            className={`text-gray-600 hover:text-purple-600 text-sm ${les._id === lessonId ? 'font-medium text-purple-600' : ''}`}
                          >
                            {les.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))
            ) : (
              // Fallback to mock topics if no API data
              <>
                {subject === 'math' && (
                  <>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Algebra</a></li>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Geometry</a></li>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Calculus</a></li>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Trigonometry</a></li>
                  </>
                )}
                {subject === 'science' && (
                  <>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Physics</a></li>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Chemistry</a></li>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Biology</a></li>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Earth Science</a></li>
                  </>
                )}
                {subject === 'english' && (
                  <>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Grammar</a></li>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Literature</a></li>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Writing</a></li>
                    <li><a href="#" className="text-purple-600 hover:underline text-sm">Comprehension</a></li>
                  </>
                )}
              </>
            )}
          </ul>
        </div>
          
          <div>
            <h2 className="text-lg font-semibold mb-2">Resources</h2>
            <ul className="space-y-2">
              {chapter && chapter.resources && chapter.resources.length > 0 ? (
                chapter.resources.map((resource, index) => (
                  <li key={index}>
                    <a 
                      href={resource.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-purple-600 hover:underline text-sm"
                    >
                      <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                      </svg>
                      {resource.title}
                    </a>
                  </li>
                ))
              ) : (
                // Fallback resources if no API data
                <>
                  <li>
                    <a href="#" className="flex items-center text-purple-600 hover:underline text-sm">
                      <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                      </svg>
                      NCERT Textbooks
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center text-purple-600 hover:underline text-sm">
                      <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
                        <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h8a2 2 0 00-2-2H5z" />
                      </svg>
                      Practice Worksheets
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center text-purple-600 hover:underline text-sm">
                      <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                      </svg>
                      Video Lessons
                    </a>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-gray-50">
          {/* Lesson Content */}
          {lesson && (
            <div className="bg-white shadow-sm p-6 mb-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{lesson.title}</h2>
              <div className="prose max-w-none">
                {lesson.content && lesson.content.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </div>
          )}
          
          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="max-w-3xl mx-auto">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`mb-4 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-xs md:max-w-md lg:max-w-lg rounded-lg p-3 ${message.sender === 'user' 
                      ? 'bg-purple-600 text-white rounded-br-none' 
                      : 'bg-white text-gray-800 rounded-bl-none shadow-md'}`}
                  >
                    <p>{message.text}</p>
                    <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-purple-200' : 'text-gray-500'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start mb-4">
                  <div className="bg-white text-gray-800 rounded-lg rounded-bl-none shadow-md p-4">
                    <div className="flex space-x-2">
                      <div className="h-3 w-3 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="h-3 w-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="h-3 w-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="bg-white border-t border-gray-200 p-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-end">
                <button 
                  onClick={toggleRecording}
                  className={`flex-shrink-0 p-2 rounded-full mr-2 ${isRecording ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-600'} hover:bg-gray-300 transition duration-200`}
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </button>
                <div className="flex-1 relative">
                  <textarea
                    className="w-full border border-gray-300 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    rows="2"
                    placeholder={language === 'english' ? "Type your question here..." : "अपना प्रश्न यहां टाइप करें..."}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                  {isRecording && (
                    <div className="absolute top-0 left-0 right-0 bottom-0 bg-gray-100 bg-opacity-75 flex items-center justify-center">
                      <div className="text-red-500 animate-pulse flex items-center">
                        <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
                        </svg>
                        {language === 'english' ? "Listening..." : "सुन रहा है..."}
                      </div>
                    </div>
                  )}
                </div>
                <button 
                  onClick={handleSendMessage}
                  disabled={inputMessage.trim() === '' || loading}
                  className="flex-shrink-0 bg-purple-600 text-white p-2 rounded-full ml-2 hover:bg-purple-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
              <div className="mt-2 text-xs text-gray-500 text-center">
                {language === 'english' 
                  ? "Ask any question related to your studies. Our AI tutor is here to help!"
                  : "अपनी पढ़ाई से संबंधित कोई भी प्रश्न पूछें। हमारा AI शिक्षक आपकी मदद के लिए यहां है!"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Classroom;