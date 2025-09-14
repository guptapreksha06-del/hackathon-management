import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Timer from './Timer';
import TeamNameGenerator from './TeamNameGenerator';
import TodoList from './TodoList';
import ChatRoom from './ChatRoom';
import IdeasPanel from './IdeasPanel';
import CodeBackup from './CodeBackup';
import AIMentor from './AIMentor';
import FileUpload from './FileUpload';

const FeaturePage = () => {
  const { featureId } = useParams();
  const navigate = useNavigate();

  const featureComponents = {
    'timer': Timer,
    'team-generator': TeamNameGenerator,
    'todo-list': TodoList,
    'chat': ChatRoom,
    'ideas': IdeasPanel,
    'code-backup': CodeBackup,
    'ai-mentor': AIMentor,
    'file-upload': FileUpload
  };

  const featureNames = {
    'timer': 'Smart Timer',
    'team-generator': 'Team Name Generator',
    'todo-list': 'Shared To-Do List',
    'chat': 'Real-Time Chat',
    'ideas': 'Ideas Panel',
    'code-backup': 'Auto Backup',
    'ai-mentor': 'AI Mentor',
    'file-upload': 'File Sharing'
  };

  const FeatureComponent = featureComponents[featureId];

  if (!FeatureComponent) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-gray-600 mb-8">Feature not found</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
      </div>
      
      {/* Header */}
      <header className="relative bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="group flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors duration-300"
              >
                <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span className="font-medium">Back to Dashboard</span>
              </button>
              <div className="h-6 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
              <div className="flex items-center">
                <span className="text-purple-600 text-xl">&lt;/&gt;</span>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-purple-800 bg-clip-text text-transparent ml-2">
                  {featureNames[featureId]}
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm bg-gradient-to-r from-gray-600 to-gray-500 bg-clip-text text-transparent font-medium">
                Hackathon Helper
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div className="w-full max-w-5xl">
            <div className="relative">
              <FeatureComponent />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative mt-16 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white py-12 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                <span className="text-purple-400">&lt;/&gt;</span> Hackathon Helper
              </span>
            </div>
            <p className="text-gray-300 text-sm">
              Empowering hackathon teams worldwide with essential tools for collaboration, productivity, and success.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FeaturePage;
