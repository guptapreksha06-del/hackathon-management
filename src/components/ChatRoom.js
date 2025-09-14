import React, { useState, useRef, useEffect } from 'react';

const ChatRoom = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Welcome to the team chat! 🎉', sender: 'System', timestamp: new Date(), isOwn: false },
    { id: 2, text: 'Hey team! Ready to build something amazing?', sender: 'Alex', timestamp: new Date(Date.now() - 3600000), isOwn: true },
    { id: 3, text: 'Absolutely! What should we work on first?', sender: 'Sarah', timestamp: new Date(Date.now() - 3300000), isOwn: false },
    { id: 4, text: 'I think we should start with the database design', sender: 'Mike', timestamp: new Date(Date.now() - 3000000), isOwn: false }
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        text: newMessage,
        sender: 'You',
        timestamp: new Date(),
        isOwn: true
      };
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-96 flex flex-col">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
          <span className="text-blue-600 text-lg">💬</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Real-Time Chat</h3>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-3">
        {messages.map(message => (
          <div
            key={message.id}
            className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.isOwn
                  ? 'bg-blue-600 text-white'
                  : message.sender === 'System'
                  ? 'bg-gray-200 text-gray-800'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              {message.sender !== 'System' && (
                <div className={`text-xs font-medium mb-1 ${
                  message.isOwn ? 'text-blue-100' : 'text-gray-600'
                }`}>
                  {message.sender}
                </div>
              )}
              <p className="text-sm">{message.text}</p>
              <div className={`text-xs mt-1 ${
                message.isOwn ? 'text-blue-100' : 'text-gray-500'
              }`}>
                {formatTime(message.timestamp)}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex space-x-2">
        <input
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={sendMessage}
          disabled={!newMessage.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
        >
          📤
        </button>
      </div>

      <div className="mt-2 text-xs text-gray-500 text-center">
        Press Enter to send • Shift+Enter for new line
      </div>
    </div>
  );
};

export default ChatRoom;
