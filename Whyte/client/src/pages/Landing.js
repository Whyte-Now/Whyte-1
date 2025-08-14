import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  const subjects = [
    { name: 'Math', icon: '📐' },
    { name: 'Science', icon: '🔬' },
    { name: 'English', icon: '📚' },
    { name: 'Social Studies', icon: '🌍' },
    { name: 'History', icon: '🏛️' },
    { name: 'Geography', icon: '🗺️' },
    { name: 'Computer Science', icon: '💻' },
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">Your Personal AI Tutor, Anytime, Anywhere</h1>
          <p className="text-xl mb-8">Experience interactive learning with our AI tutors specialized in NCERT/CBSE curriculum</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register?trial=true" className="bg-white text-purple-700 font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition duration-300">
              Free Trial Class
            </Link>
            <Link to="/register" className="bg-transparent border-2 border-white text-white font-bold py-3 px-6 rounded-full hover:bg-white hover:text-purple-700 transition duration-300">
              Enroll Now
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Whyte?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="feature-card bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-semibold mb-2">7 Expert AI Tutors</h3>
              <p>PhD-level AI tutors specialized in different subjects of NCERT/CBSE curriculum</p>
            </div>
            <div className="feature-card bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">🗣️</div>
              <h3 className="text-xl font-semibold mb-2">Hindi & English Support</h3>
              <p>Learn in your preferred language with our multilingual AI tutors</p>
            </div>
            <div className="feature-card bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-semibold mb-2">Voice + Chat Interactions</h3>
              <p>Interact with tutors through voice or text chat for a natural learning experience</p>
            </div>
            <div className="feature-card bg-white p-6 rounded-lg shadow-md">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-semibold mb-2">Personalized Learning</h3>
              <p>Adaptive explanations based on your age and learning speed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Explore Our Subjects</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {subjects.map((subject, index) => (
              <div key={index} className="subject-card bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300 cursor-pointer">
                <div className="text-5xl mb-4">{subject.icon}</div>
                <h3 className="text-xl font-semibold">{subject.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Subscription Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <div className="pricing-card bg-white p-8 rounded-lg shadow-md border-t-4 border-blue-500">
              <h3 className="text-2xl font-bold mb-2">Basic</h3>
              <p className="text-gray-600 mb-6">1 Subject</p>
              <div className="text-4xl font-bold mb-6">$39<span className="text-lg font-normal text-gray-600">/month</span></div>
              <ul className="mb-8 space-y-2">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Access to 1 AI tutor</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Voice & chat interactions</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Personalized learning</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> PDF library access</li>
              </ul>
              <div className="text-center mb-4">
                <p className="text-sm text-gray-600 mb-2">Save with longer plans:</p>
                <p className="font-semibold">Quarterly: $105 (save 10%)</p>
                <p className="font-semibold">Yearly: $360 (save 23%)</p>
              </div>
              <Link to="/register?plan=basic" className="block w-full bg-blue-500 text-white text-center py-3 rounded-lg font-semibold hover:bg-blue-600 transition duration-300">
                Get Started
              </Link>
            </div>

            {/* Standard Plan */}
            <div className="pricing-card bg-white p-8 rounded-lg shadow-md border-t-4 border-purple-500 transform scale-105">
              <div className="absolute top-0 right-0 bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
              <h3 className="text-2xl font-bold mb-2">Standard</h3>
              <p className="text-gray-600 mb-6">Up to 3 Subjects</p>
              <div className="text-4xl font-bold mb-6">$99<span className="text-lg font-normal text-gray-600">/month</span></div>
              <ul className="mb-8 space-y-2">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Access to 3 AI tutors</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Voice & chat interactions</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Personalized learning</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> PDF library access</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Priority support</li>
              </ul>
              <div className="text-center mb-4">
                <p className="text-sm text-gray-600 mb-2">Save with longer plans:</p>
                <p className="font-semibold">Quarterly: $270 (save 10%)</p>
                <p className="font-semibold">Yearly: $900 (save 24%)</p>
              </div>
              <Link to="/register?plan=standard" className="block w-full bg-purple-500 text-white text-center py-3 rounded-lg font-semibold hover:bg-purple-600 transition duration-300">
                Get Started
              </Link>
            </div>

            {/* Premium Plan */}
            <div className="pricing-card bg-white p-8 rounded-lg shadow-md border-t-4 border-pink-500">
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <p className="text-gray-600 mb-6">All 7 Subjects</p>
              <div className="text-4xl font-bold mb-6">$149<span className="text-lg font-normal text-gray-600">/month</span></div>
              <ul className="mb-8 space-y-2">
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Access to all 7 AI tutors</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Voice & chat interactions</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Personalized learning</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Full PDF library access</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> VIP support</li>
                <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Advanced analytics</li>
              </ul>
              <div className="text-center mb-4">
                <p className="text-sm text-gray-600 mb-2">Save with longer plans:</p>
                <p className="font-semibold">Quarterly: $405 (save 10%)</p>
                <p className="font-semibold">Yearly: $1,380 (save 23%)</p>
              </div>
              <Link to="/register?plan=premium" className="block w-full bg-pink-500 text-white text-center py-3 rounded-lg font-semibold hover:bg-pink-600 transition duration-300">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Learning Experience?</h2>
          <p className="text-xl mb-8">Start with a free trial class today and experience the power of AI tutoring</p>
          <Link to="/register?trial=true" className="bg-white text-purple-700 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition duration-300 inline-block">
            Try Free Class Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;