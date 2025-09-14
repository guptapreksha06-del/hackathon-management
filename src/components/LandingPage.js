import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 'timer',
      title: 'Smart Timer',
      description: 'Pomodoro timer with coding and break intervals to maintain peak productivity throughout your hackathon.',
      icon: '⏱️',
      color: 'blue',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    // {
    //   id: 'team-generator',
    //   title: 'Team Name Generator',
    //   description: 'Generate creative and memorable team names instantly. Never struggle with team naming again.',
    //   icon: '👥',
    //   color: 'purple',
    //   bgColor: 'bg-purple-100',
    //   textColor: 'text-purple-600'
    // },
    {
      id: 'todo-list',
      title: 'Shared To-Do List',
      description: 'Collaborative task management to keep your team organized and on track throughout the event.',
      icon: '✅',
      color: 'green',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      id: 'chat',
      title: 'Real-Time Chat',
      description: 'Instant messaging for seamless team communication and quick decision making.',
      icon: '💬',
      color: 'blue',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      id: 'ideas',
      title: 'Ideas Panel',
      description: 'Collaborative space for brainstorming, submitting ideas, and voting on the best concepts.',
      icon: '💡',
      color: 'orange',
      bgColor: 'bg-orange-100',
      textColor: 'text-orange-600'
    },
    {
      id: 'code-backup',
      title: 'Auto Backup',
      description: 'Automatic timestamped backup of code snippets and design sketches for easy version control.',
      icon: '💾',
      color: 'teal',
      bgColor: 'bg-teal-100',
      textColor: 'text-teal-600'
    },
    {
      id: 'ai-mentor',
      title: 'AI Mentor',
      description: 'Get personalized guidance and technical advice based on your project idea and progress.',
      icon: '🤖',
      color: 'purple',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
    {
      id: 'file-upload',
      title: 'File Sharing',
      description: 'Secure upload and download of mockups, presentations, code snippets, and other assets.',
      icon: '📂',
      color: 'red',
      bgColor: 'bg-red-100',
      textColor: 'text-red-600'
    }
  ];

  const handleCardClick = (featureId) => {
    navigate(`/feature/${featureId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-gradient-to-br from-green-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-2000"></div>
      </div>
      
      {/* Header */}
      <header className="relative bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  <span className="text-purple-600">&lt;/&gt;</span> Hackathon Helper
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm bg-gradient-to-r from-gray-600 to-gray-500 bg-clip-text text-transparent font-medium">
                Your Ultimate Hackathon Companion
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 mb-6">
            <span className="text-sm font-medium bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              🚀 Hackathon Success Toolkit
            </span>
          </div>
          <h2 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 via-purple-800 to-blue-800 bg-clip-text text-transparent">
              Everything You Need to Win
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Comprehensive toolkit designed by hackathon veterans to streamline your workflow and maximize your team's potential during intense coding competitions.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              onClick={() => handleCardClick(feature.id)}
              className="group relative bg-white/70 backdrop-blur-sm rounded-2xl p-8 cursor-pointer border border-white/20 hover:border-white/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'fadeInUp 0.6s ease-out forwards'
              }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Content */}
              <div className="relative text-center">
                {/* Icon with gradient background */}
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 ${
                  feature.color === 'blue' ? 'bg-gradient-to-br from-blue-400 to-blue-600' :
                  feature.color === 'purple' ? 'bg-gradient-to-br from-purple-400 to-purple-600' :
                  feature.color === 'green' ? 'bg-gradient-to-br from-green-400 to-green-600' :
                  feature.color === 'orange' ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                  feature.color === 'teal' ? 'bg-gradient-to-br from-teal-400 to-teal-600' :
                  feature.color === 'red' ? 'bg-gradient-to-br from-red-400 to-red-600' :
                  'bg-gradient-to-br from-gray-400 to-gray-600'
                } shadow-lg group-hover:shadow-xl`}>
                  <span className="text-3xl text-white drop-shadow-sm">{feature.icon}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-300">
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 leading-relaxed text-sm group-hover:text-gray-700 transition-colors duration-300">
                  {feature.description}
                </p>
                
                {/* Hover arrow */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="relative bg-gradient-to-br from-white/80 to-purple-50/80 backdrop-blur-sm rounded-3xl shadow-2xl shadow-purple-500/10 p-12 max-w-4xl mx-auto border border-white/20">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-transparent to-blue-600/5 rounded-3xl"></div>
            
            <div className="relative">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 to-blue-100 mb-6">
                <span className="text-sm font-medium bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  🏆 Ready to Win?
                </span>
              </div>
              
              <h3 className="text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-gray-900 via-purple-800 to-blue-800 bg-clip-text text-transparent">
                  Ready to Dominate Your Next Hackathon?
                </span>
              </h3>
              
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                Join thousands of developers who trust Hackathon Helper for their winning projects. Your success story starts here.
              </p>
              
              <button className="group relative bg-gradient-to-r from-purple-600 via-blue-600 to-purple-700 hover:from-purple-700 hover:via-blue-700 hover:to-purple-800 text-white font-bold py-4 px-12 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25">
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Start Your Journey</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative mt-20 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white py-16 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                <span className="text-purple-400">&lt;/&gt;</span> Hackathon Helper
              </span>
            </div>
            <p className="text-gray-300 mb-6 text-lg max-w-2xl mx-auto leading-relaxed">
              Empowering hackathon teams worldwide with essential tools for collaboration, productivity, and success.
            </p>
            <div className="flex justify-center space-x-6 mb-8">
              {['🚀 Fast', '🎯 Focused', '💪 Powerful', '🏆 Winning'].map((item, index) => (
                <div key={index} className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                  <span className="text-sm font-medium text-white">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-400">
              © 2024 Hackathon Helper. Built for hackathon champions. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
