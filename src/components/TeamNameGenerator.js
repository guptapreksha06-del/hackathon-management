import React, { useState } from 'react';

const TeamNameGenerator = () => {
  const [currentName, setCurrentName] = useState('Click generate to get a team name!');
  
  const teamNames = [
    'Code Crusaders 🚀',
    'Binary Bandits 💻',
    'Pixel Pirates 🏴‍☠️',
    'Debug Dynasty 🐛',
    'Algorithm Avengers ⚡',
    'Syntax Squad 🔥',
    'Byte Builders 🏗️',
    'Function Force 💪',
    'Data Dragons 🐉',
    'Cloud Commanders ☁️',
    'API Assassins 🎯',
    'React Rangers 🎨',
    'Python Pythons 🐍',
    'JavaScript Jedi ⚔️',
    'CSS Champions 🏆',
    'Node Ninjas 🥷',
    'Git Guardians 🛡️',
    'Hack Heroes 🦸‍♂️',
    'Code Conquerors 👑',
    'Tech Titans ⚡'
  ];

  const generateName = () => {
    const randomIndex = Math.floor(Math.random() * teamNames.length);
    setCurrentName(teamNames[randomIndex]);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
          <span className="text-purple-600 text-lg">👥</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Team Name Generator</h3>
      </div>
      
      <div className="text-center mb-6">
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <p className="text-lg font-medium text-gray-700 min-h-[3rem] flex items-center justify-center">
            {currentName}
          </p>
        </div>
        
        <button
          onClick={generateName}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
        >
          🎲 Generate Team Name
        </button>
      </div>

      <div className="bg-blue-50 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">Pro Tips:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Keep it memorable and easy to pronounce</li>
          <li>• Make sure it's available on social platforms</li>
          <li>• Consider your project theme</li>
          <li>• Add emojis for extra personality! 🎉</li>
        </ul>
      </div>
    </div>
  );
};

export default TeamNameGenerator;
