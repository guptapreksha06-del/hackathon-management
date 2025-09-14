import React, { useState } from 'react';

const CodeBackup = () => {
  const [snippets, setSnippets] = useState([
    {
      id: 1,
      title: 'Database Schema',
      content: 'CREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  username VARCHAR(50) UNIQUE NOT NULL,\n  email VARCHAR(100) UNIQUE NOT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);',
      type: 'code',
      timestamp: new Date(Date.now() - 7200000)
    },
    {
      id: 2,
      title: 'API Design Notes',
      content: 'User Authentication:\n- POST /auth/login\n- POST /auth/register\n- GET /auth/profile\n\nResponse format: { success: boolean, data: any, message: string }',
      type: 'notes',
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: 3,
      title: 'Frontend Component Structure',
      content: 'App.js\n├── Header\n├── Dashboard\n│   ├── Timer\n│   ├── TodoList\n│   └── ChatRoom\n└── Footer',
      type: 'design',
      timestamp: new Date(Date.now() - 1800000)
    }
  ]);
  
  const [currentSnippet, setCurrentSnippet] = useState('');
  const [snippetTitle, setSnippetTitle] = useState('');
  const [snippetType, setSnippetType] = useState('code');

  const saveSnippet = () => {
    if (currentSnippet.trim() && snippetTitle.trim()) {
      const snippet = {
        id: Date.now(),
        title: snippetTitle,
        content: currentSnippet,
        type: snippetType,
        timestamp: new Date()
      };
      setSnippets([snippet, ...snippets]);
      setCurrentSnippet('');
      setSnippetTitle('');
      setSnippetType('code');
    }
  };

  const formatTimestamp = (timestamp) => {
    return timestamp.toLocaleString([], { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'code': return 'bg-blue-100 text-blue-800';
      case 'notes': return 'bg-green-100 text-green-800';
      case 'design': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'code': return '💻';
      case 'notes': return '📝';
      case 'design': return '🎨';
      default: return '📄';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center mr-3">
          <span className="text-teal-600 text-lg">💾</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Code Backup</h3>
      </div>

      {/* Save new snippet */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="space-y-3">
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Snippet title..."
              value={snippetTitle}
              onChange={(e) => setSnippetTitle(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            <select
              value={snippetType}
              onChange={(e) => setSnippetType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="code">💻 Code</option>
              <option value="notes">📝 Notes</option>
              <option value="design">🎨 Design</option>
            </select>
          </div>
          <textarea
            placeholder="Paste your code, notes, or design ideas here..."
            value={currentSnippet}
            onChange={(e) => setCurrentSnippet(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 font-mono text-sm"
          />
          <button
            onClick={saveSnippet}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            💾 Save Snippet
          </button>
        </div>
      </div>

      {/* Snippets history */}
      <div>
        <h4 className="text-md font-semibold text-gray-900 mb-3">Saved Snippets</h4>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {snippets.map(snippet => (
            <div
              key={snippet.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span>{getTypeIcon(snippet.type)}</span>
                  <h5 className="font-medium text-gray-900">{snippet.title}</h5>
                  <span className={`text-xs px-2 py-1 rounded-full ${getTypeColor(snippet.type)}`}>
                    {snippet.type}
                  </span>
                </div>
                <span className="text-xs text-gray-500">
                  {formatTimestamp(snippet.timestamp)}
                </span>
              </div>
              <pre className="text-sm text-gray-700 bg-gray-50 p-3 rounded border overflow-x-auto whitespace-pre-wrap">
                {snippet.content}
              </pre>
            </div>
          ))}
        </div>
      </div>

      {snippets.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          <p>No snippets saved yet. Save your first one above! 📚</p>
        </div>
      )}

      <div className="mt-4 text-xs text-gray-500 text-center">
        💾 Auto-backup your code, notes, and designs with timestamps
      </div>
    </div>
  );
};

export default CodeBackup;
