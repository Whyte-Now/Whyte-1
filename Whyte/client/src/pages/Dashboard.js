import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [userData, setUserData] = useState({
    name: user?.name || 'Student',
    grade: user?.grade || '10th Grade',
    plan: user?.plan || 'standard',
    subjects: [
      { id: 1, name: 'Math', progress: 65, icon: '📐', lastActivity: '2 days ago' },
      { id: 2, name: 'Science', progress: 42, icon: '🔬', lastActivity: 'Yesterday' },
      { id: 3, name: 'English', progress: 78, icon: '📚', lastActivity: 'Today' },
    ],
    recentLessons: [
      { id: 1, title: 'Quadratic Equations', subject: 'Math', date: 'Today', duration: '45 min' },
      { id: 2, title: 'Cell Structure', subject: 'Science', date: 'Yesterday', duration: '30 min' },
      { id: 3, title: 'Essay Writing', subject: 'English', date: '3 days ago', duration: '60 min' },
    ],
    upcomingAssignments: [
      { id: 1, title: 'Practice Problems', subject: 'Math', dueDate: 'Tomorrow' },
      { id: 2, title: 'Lab Report', subject: 'Science', dueDate: 'In 3 days' },
    ],
    achievements: [
      { id: 1, title: 'Fast Learner', description: 'Completed 5 lessons in a day', icon: '🚀' },
      { id: 2, title: 'Math Wizard', description: 'Scored 100% in 3 consecutive math quizzes', icon: '🧙‍♂️' },
      { id: 3, title: 'Consistent', description: 'Logged in for 7 days in a row', icon: '📆' },
    ],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch user data
    const fetchUserData = async () => {
      try {
        // This would be replaced with actual API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        // Data is already set in the initial state for demo purposes
        setLoading(false);
      } catch (error) {
        console.error('Error fetching user data:', error);
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg shadow-md p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {userData.name}!</h1>
              <p className="text-indigo-100">{userData.grade} • {userData.plan.charAt(0).toUpperCase() + userData.plan.slice(1)} Plan</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link to="/settings" className="bg-white text-purple-600 px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition duration-300">
                Account Settings
              </Link>
            </div>
          </div>
        </div>

        {/* Main Dashboard Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column - Enrolled Subjects */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Your Subjects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {userData.subjects.map((subject) => (
                <div key={subject.id} className="bg-white rounded-lg shadow-md overflow-hidden hover-card">
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-3xl">{subject.icon}</div>
                      <span className="text-sm text-gray-500">{subject.lastActivity}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{subject.name}</h3>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                      <div 
                        className="bg-purple-600 h-2.5 rounded-full" 
                        style={{ width: `${subject.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{subject.progress}% Complete</span>
                      <Link 
                        to={`/classroom/${subject.name.toLowerCase()}`}
                        className="text-purple-600 hover:text-purple-800 font-medium text-sm"
                      >
                        Continue
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
              {userData.plan !== 'premium' && (
                <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center p-5 hover-card">
                  <div className="text-3xl mb-2">➕</div>
                  <p className="text-gray-600 text-center mb-3">Add more subjects</p>
                  <Link 
                    to="/pricing"
                    className="text-purple-600 hover:text-purple-800 font-medium text-sm"
                  >
                    Upgrade Plan
                  </Link>
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Recent Activity</h2>
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-4">Recent Lessons</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lesson</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {userData.recentLessons.map((lesson) => (
                        <tr key={lesson.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{lesson.title}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lesson.subject}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lesson.date}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{lesson.duration}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <a href="#" className="text-purple-600 hover:text-purple-900">Review</a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div>
            {/* Upcoming Assignments */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-4">Upcoming Assignments</h3>
                {userData.upcomingAssignments.length > 0 ? (
                  <ul className="space-y-4">
                    {userData.upcomingAssignments.map((assignment) => (
                      <li key={assignment.id} className="flex items-start">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">{assignment.title}</p>
                          <div className="flex text-xs text-gray-500">
                            <span>{assignment.subject}</span>
                            <span className="mx-1">•</span>
                            <span className="font-medium">{assignment.dueDate}</span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500 text-center py-4">No upcoming assignments</p>
                )}
                <div className="mt-4 text-center">
                  <a href="#" className="text-sm font-medium text-purple-600 hover:text-purple-800">
                    View All Assignments
                  </a>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-4">Your Achievements</h3>
                <ul className="space-y-4">
                  {userData.achievements.map((achievement) => (
                    <li key={achievement.id} className="flex items-center p-3 bg-purple-50 rounded-lg">
                      <div className="text-2xl mr-3">{achievement.icon}</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{achievement.title}</p>
                        <p className="text-xs text-gray-500">{achievement.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 text-center">
                  <a href="#" className="text-sm font-medium text-purple-600 hover:text-purple-800">
                    View All Achievements
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-5">
                <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="flex items-center p-2 hover:bg-purple-50 rounded-md transition duration-200">
                      <svg className="h-5 w-5 text-purple-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <span className="text-gray-700">Study Materials</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center p-2 hover:bg-purple-50 rounded-md transition duration-200">
                      <svg className="h-5 w-5 text-purple-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                      </svg>
                      <span className="text-gray-700">Practice Tests</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center p-2 hover:bg-purple-50 rounded-md transition duration-200">
                      <svg className="h-5 w-5 text-purple-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                      <span className="text-gray-700">Notifications</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="flex items-center p-2 hover:bg-purple-50 rounded-md transition duration-200">
                      <svg className="h-5 w-5 text-purple-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-gray-700">Help Center</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;