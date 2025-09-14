import React, { useState } from 'react';

const IdeasPanel = () => {
  const [ideas, setIdeas] = useState([
    { id: 1, text: 'Build a social media analytics dashboard', votes: 8, author: 'Alex' },
    { id: 2, text: 'Create an AI-powered code review tool', votes: 12, author: 'Sarah' },
    { id: 3, text: 'Develop a real-time collaboration whiteboard', votes: 5, author: 'Mike' },
    { id: 4, text: 'Make a blockchain-based voting system', votes: 3, author: 'Emma' }
  ]);
  
  const [newIdea, setNewIdea] = useState('');

  const addIdea = () => {
    if (newIdea.trim()) {
      const idea = {
        id: Date.now(),
        text: newIdea,
        votes: 0,
        author: 'You'
      };
      setIdeas([...ideas, idea]);
      setNewIdea('');
    }
  };

  const upvoteIdea = (id) => {
    setIdeas(ideas.map(idea => 
      idea.id === id ? { ...idea, votes: idea.votes + 1 } : idea
    ));
  };

  const sortedIdeas = [...ideas].sort((a, b) => b.votes - a.votes);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
          <span className="text-orange-600 text-lg">💡</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Ideas Panel</h3>
      </div>

      {/* Add new idea */}
      <div className="mb-6">
        <div className="flex space-x-2">
          <input
            type="text"
            placeholder="Share your brilliant idea..."
            value={newIdea}
            onChange={(e) => setNewIdea(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button
            onClick={addIdea}
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            ➕ Add
          </button>
        </div>
      </div>

      {/* Ideas list */}
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {sortedIdeas.map(idea => (
          <div
            key={idea.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-gray-900 mb-2">{idea.text}</p>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">by {idea.author}</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-sm font-medium text-gray-600">{idea.votes}</span>
                    <span className="text-xs text-gray-500">votes</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => upvoteIdea(idea.id)}
                className="ml-4 bg-orange-100 hover:bg-orange-200 text-orange-600 px-3 py-1 rounded-lg transition-colors flex items-center space-x-1"
              >
                <span>👍</span>
                <span className="text-sm font-medium">Vote</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {ideas.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          <p>No ideas yet. Be the first to share! 🚀</p>
        </div>
      )}

      <div className="mt-4 text-xs text-gray-500 text-center">
        💡 Brainstorm freely • Vote on the best ideas • Build the winning concept!
      </div>
    </div>
  );
};

export default IdeasPanel;
