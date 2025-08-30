import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">MediCare AI</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Comprehensive Healthcare Management Platform powered by AI. 
            Connect with doctors, manage your health, and get intelligent health insights.
          </p>

          {!user ? (
            <div className="space-x-4">
              <Link 
                to="/login" 
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Get Started
              </Link>
              <Link 
                to="/register" 
                className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <Link 
              to="/dashboard" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Go to Dashboard
            </Link>
          )}
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-3xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-3">AI Symptom Checker</h3>
            <p className="text-gray-600">
              Get intelligent preliminary diagnosis with our advanced AI system.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-3xl mb-4">📹</div>
            <h3 className="text-xl font-semibold mb-3">Telemedicine</h3>
            <p className="text-gray-600">
              Connect with doctors through secure video consultations.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-3">Health Analytics</h3>
            <p className="text-gray-600">
              Track your health metrics and get personalized insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;