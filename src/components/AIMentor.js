import React, { useState } from 'react';

const AIMentor = () => {
  const [userInput, setUserInput] = useState('');
  const [conversation, setConversation] = useState([
    {
      id: 1,
      type: 'mentor',
      message: 'Hello! I\'m your AI mentor 🤖 Ready to help you dominate this hackathon! Share your project idea and I\'ll analyze it, provide feedback, and suggest improvements!',
      timestamp: new Date()
    }
  ]);

  // Enhanced detection if input is an idea or general question
  const isIdeaSubmission = (input) => {
    const ideaIndicators = [
      'build', 'create', 'make', 'develop', 'design', 'app', 'website', 'tool', 'platform',
      'system', 'solution', 'project', 'idea', 'concept', 'prototype', 'mvp', 'hackathon',
      'ai', 'blockchain', 'mobile', 'web', 'game', 'dashboard', 'analytics', 'chat', 'social',
      'iot', 'smart', 'automated', 'algorithm', 'machine learning', 'data', 'api', 'service'
    ];
    const questionIndicators = [
      'how', 'what', 'when', 'where', 'why', 'can you', 'should i', 'is it', 'do you',
      'help me', 'advice', 'tips', 'suggest', 'recommend', '?', 'time', 'team', 'present'
    ];
    
    const text = input.toLowerCase();
    const hasIdeaWords = ideaIndicators.some(word => text.includes(word));
    const hasQuestionWords = questionIndicators.some(word => text.includes(word));
    
    // More lenient detection - if it has idea words and is not clearly a question
    return hasIdeaWords && !hasQuestionWords;
  };

  // Human-like responses for general questions
  const getHumanResponse = (input) => {
    const text = input.toLowerCase();
    
    // Time management questions
    if (text.includes('time') || text.includes('schedule') || text.includes('timeline')) {
      return `⏰ **Time Management Tips:**\n\n` +
        `• Start with a 2-hour planning session - define your MVP\n` +
        `• Use the Pomodoro technique (25min work, 5min break)\n` +
        `• Allocate 30% of time to planning, 60% to building, 10% to polish\n` +
        `• Have a working prototype by hour 8-10\n` +
        `• Reserve last 2-3 hours for demo preparation\n\n` +
        `Remember: Done is better than perfect in hackathons! 🚀`;
    }
    
    // Team questions
    if (text.includes('team') || text.includes('collaborate') || text.includes('work together')) {
      return `👥 **Team Collaboration:**\n\n` +
        `• Use version control (Git) from the start\n` +
        `• Assign clear roles: frontend, backend, designer, presenter\n` +
        `• Have daily standups every 4-6 hours\n` +
        `• Use the chat room for quick decisions\n` +
        `• Keep the shared to-do list updated\n` +
        `• Practice your pitch together multiple times\n\n` +
        `Good communication wins hackathons! 💪`;
    }
    
    // Technical questions
    if (text.includes('tech') || text.includes('stack') || text.includes('technology')) {
      return `💻 **Tech Stack Recommendations:**\n\n` +
        `**For Web Apps:**\n` +
        `• Frontend: React + TailwindCSS (fast to build)\n` +
        `• Backend: Node.js + Express (JavaScript everywhere)\n` +
        `• Database: Firebase or Supabase (quick setup)\n` +
        `• Deployment: Vercel or Netlify (one-click deploy)\n\n` +
        `**For Mobile:**\n` +
        `• React Native or Flutter (cross-platform)\n` +
        `• Expo for React Native (faster development)\n\n` +
        `**For AI/ML:**\n` +
        `• Python + FastAPI + Streamlit\n` +
        `• Use pre-trained models (Hugging Face)\n\n` +
        `Keep it simple and focus on the core idea! 🎯`;
    }
    
    // Presentation questions
    if (text.includes('present') || text.includes('demo') || text.includes('pitch')) {
      return `🎤 **Demo & Presentation Tips:**\n\n` +
        `• Start with the problem (30 seconds)\n` +
        `• Show your solution with live demo (2-3 minutes)\n` +
        `• Explain the tech stack briefly (30 seconds)\n` +
        `• Highlight unique features (1 minute)\n` +
        `• End with impact and next steps (30 seconds)\n\n` +
        `**Pro Tips:**\n` +
        `• Have a backup video if demo fails\n` +
        `• Practice your pitch 10+ times\n` +
        `• Make eye contact with judges\n` +
        `• Show enthusiasm and passion!\n\n` +
        `You've got this! 🏆`;
    }
    
    // General motivation
    return `💡 **Hackathon Success Tips:**\n\n` +
      `• Focus on solving a real problem\n` +
      `• Build something you can demo in 3 minutes\n` +
      `• Don't over-engineer - simple is better\n` +
      `• Network with other participants\n` +
      `• Have fun and learn something new\n` +
      `• Get feedback early and often\n\n` +
      `Remember: The goal is to learn, build, and have fun! 🎉\n\n` +
      `Need specific advice? Share your project idea and I'll give you detailed feedback!`;
  };

  // Enhanced idea analysis function
  const analyzeIdea = (input) => {
    const text = input.toLowerCase();
    
    // Detect idea type with more comprehensive keywords
    const ideaTypes = {
      'web app': ['website', 'web app', 'web application', 'frontend', 'backend', 'full stack', 'dashboard', 'portal'],
      'mobile app': ['mobile', 'app', 'ios', 'android', 'react native', 'flutter', 'phone', 'tablet'],
      'ai/ml': ['ai', 'artificial intelligence', 'machine learning', 'ml', 'neural', 'deep learning', 'algorithm', 'prediction', 'chatbot', 'recommendation'],
      'blockchain': ['blockchain', 'crypto', 'cryptocurrency', 'bitcoin', 'ethereum', 'nft', 'defi', 'smart contract', 'web3'],
      'iot': ['iot', 'internet of things', 'sensor', 'arduino', 'raspberry pi', 'hardware', 'embedded', 'device'],
      'game': ['game', 'gaming', 'unity', 'unreal', 'puzzle', 'multiplayer', 'arcade', 'strategy'],
      'data': ['data', 'analytics', 'visualization', 'dashboard', 'chart', 'statistics', 'big data', 'insights'],
      'social': ['social', 'community', 'chat', 'messaging', 'social media', 'network', 'collaboration', 'sharing'],
      'productivity': ['productivity', 'task', 'todo', 'calendar', 'organizer', 'workflow', 'automation'],
      'education': ['education', 'learning', 'course', 'tutorial', 'study', 'quiz', 'knowledge']
    };

    // Detect technology mentions
    const technologies = {
      'react': ['react', 'jsx', 'component', 'hooks'],
      'vue': ['vue', 'vue.js'],
      'angular': ['angular'],
      'node': ['node', 'nodejs', 'express', 'api', 'server', 'backend'],
      'python': ['python', 'django', 'flask', 'fastapi', 'pandas', 'numpy'],
      'java': ['java', 'spring', 'springboot'],
      'database': ['database', 'sql', 'mongodb', 'postgresql', 'mysql', 'sqlite', 'firebase'],
      'cloud': ['aws', 'azure', 'google cloud', 'deployment', 'cloud', 'heroku', 'vercel'],
      'ai': ['tensorflow', 'pytorch', 'openai', 'hugging face', 'scikit-learn']
    };

    // Analyze complexity with more nuanced detection
    const complexityIndicators = {
      'simple': ['simple', 'basic', 'easy', 'quick', 'small', 'minimal', 'straightforward'],
      'medium': ['medium', 'moderate', 'standard', 'typical', 'intermediate'],
      'complex': ['complex', 'advanced', 'sophisticated', 'enterprise', 'scalable', 'multi-platform', 'real-time']
    };

    // Detect problems/solutions and market viability
    const problemKeywords = ['problem', 'issue', 'solve', 'fix', 'improve', 'help', 'difficulty', 'challenge', 'pain point'];
    const solutionKeywords = ['solution', 'answer', 'fix', 'improve', 'enhance', 'optimize', 'streamline', 'automate'];
    const marketKeywords = ['market', 'users', 'customers', 'business', 'revenue', 'monetize', 'startup'];

    // Dynamic scoring system with more variation
    let score = Math.floor(Math.random() * 15) + 25; // Base score between 25-40 for variation
    let feedback = [];
    let suggestions = [];
    let ideaType = 'general';
    let detectedTech = [];
    let complexity = 'medium';
    let strengths = [];
    let weaknesses = [];

    // Detect idea type
    for (const [type, keywords] of Object.entries(ideaTypes)) {
      if (keywords.some(keyword => text.includes(keyword))) {
        ideaType = type;
        break;
      }
    }

    // Detect technologies
    for (const [tech, keywords] of Object.entries(technologies)) {
      if (keywords.some(keyword => text.includes(keyword))) {
        detectedTech.push(tech);
      }
    }

    // Detect complexity
    for (const [level, keywords] of Object.entries(complexityIndicators)) {
      if (keywords.some(keyword => text.includes(keyword))) {
        complexity = level;
        break;
      }
    }

    // Calculate detailed description score (0-20 points)
    const descriptionScore = Math.min(20, Math.floor(text.length / 5));
    score += descriptionScore;
    
    // Technology specification bonus (0-15 points)
    const techScore = Math.min(15, detectedTech.length * 5 + (detectedTech.length > 2 ? 5 : 0));
    score += techScore;
    
    // Problem/solution identification (0-20 points)
    const problemScore = problemKeywords.filter(keyword => text.includes(keyword)).length * 5;
    const solutionScore = solutionKeywords.filter(keyword => text.includes(keyword)).length * 3;
    score += Math.min(20, problemScore + solutionScore);
    
    // Market awareness (0-10 points)
    const marketScore = marketKeywords.filter(keyword => text.includes(keyword)).length * 5;
    score += Math.min(10, marketScore);
    
    // Innovation and uniqueness bonus (0-15 points)
    const innovationKeywords = ['unique', 'novel', 'innovative', 'revolutionary', 'breakthrough', 'first', 'new', 'advanced', 'cutting-edge'];
    const innovationScore = innovationKeywords.filter(keyword => text.includes(keyword)).length * 3;
    score += Math.min(15, innovationScore);
    
    // Specificity bonus (0-10 points)
    const specificKeywords = ['specific', 'targeted', 'focused', 'particular', 'exact', 'precise'];
    const specificityScore = specificKeywords.filter(keyword => text.includes(keyword)).length * 2;
    score += Math.min(10, specificityScore);
    
    // Idea type specific scoring with more variation
    if (ideaType === 'ai/ml') {
      score += Math.floor(Math.random() * 8) + 8; // 8-15 points
      strengths.push('High technical appeal');
      if (Math.random() > 0.3) weaknesses.push('Requires domain expertise');
    } else if (ideaType === 'blockchain') {
      score += Math.floor(Math.random() * 6) + 5; // 5-10 points
      strengths.push('Innovation potential');
      if (Math.random() > 0.4) weaknesses.push('Complex implementation');
    } else if (ideaType === 'web app') {
      score += Math.floor(Math.random() * 7) + 6; // 6-12 points
      strengths.push('Quick to prototype');
      if (Math.random() > 0.5) weaknesses.push('Common choice');
    } else if (ideaType === 'mobile app') {
      score += Math.floor(Math.random() * 8) + 7; // 7-14 points
      strengths.push('High user engagement');
      if (Math.random() > 0.4) weaknesses.push('Platform complexity');
    } else if (ideaType === 'game') {
      score += Math.floor(Math.random() * 6) + 4; // 4-9 points
      strengths.push('Creative potential');
      if (Math.random() > 0.5) weaknesses.push('Time-intensive development');
    } else if (ideaType === 'data') {
      score += Math.floor(Math.random() * 7) + 5; // 5-11 points
      strengths.push('High business value');
      if (Math.random() > 0.4) weaknesses.push('Requires quality data');
    } else if (ideaType === 'iot') {
      score += Math.floor(Math.random() * 5) + 3; // 3-7 points
      strengths.push('Physical-digital integration');
      if (Math.random() > 0.3) weaknesses.push('Hardware complexity');
    } else if (ideaType === 'social') {
      score += Math.floor(Math.random() * 6) + 5; // 5-10 points
      strengths.push('Viral potential');
      if (Math.random() > 0.5) weaknesses.push('Network effect challenges');
    } else if (ideaType === 'productivity') {
      score += Math.floor(Math.random() * 8) + 7; // 7-14 points
      strengths.push('Clear utility');
      if (Math.random() > 0.6) weaknesses.push('Competitive market');
    } else if (ideaType === 'education') {
      score += Math.floor(Math.random() * 7) + 6; // 6-12 points
      strengths.push('Social impact');
      if (Math.random() > 0.5) weaknesses.push('User engagement challenges');
    }
    
    // Complexity-based scoring with variation
    if (complexity === 'simple') {
      score += Math.floor(Math.random() * 6) + 6; // 6-11 points
      strengths.push('Achievable scope');
      if (Math.random() > 0.4) strengths.push('Quick to market');
    } else if (complexity === 'complex') {
      score -= Math.floor(Math.random() * 8) + 3; // -3 to -10 points
      weaknesses.push('May be too ambitious');
      if (Math.random() > 0.6) weaknesses.push('High risk of incomplete delivery');
    }
    
    // Add some randomness for more realistic variation (±5 points)
    score += Math.floor(Math.random() * 11) - 5;
    
    // Specific feedback based on analysis
    if (ideaType === 'ai/ml') {
      feedback.push('🤖 AI/ML project - high impact potential!');
      suggestions.push('Consider using pre-trained models to save time');
      suggestions.push('Focus on data collection and model accuracy');
      suggestions.push('Have a clear use case and target audience');
    } else if (ideaType === 'blockchain') {
      feedback.push('⛓️ Blockchain project - innovative but complex');
      suggestions.push('Ensure clear use case for decentralization');
      suggestions.push('Consider gas fees and scalability issues');
      suggestions.push('Have a working web2 version as backup');
    } else if (ideaType === 'web app') {
      feedback.push('🌐 Web application - hackathon-friendly choice!');
      suggestions.push('Focus on user experience and responsive design');
      suggestions.push('Plan your tech stack and deployment early');
      suggestions.push('Consider using frameworks like Next.js or Vite');
    } else if (ideaType === 'mobile app') {
      feedback.push('📱 Mobile app - great user engagement potential');
      suggestions.push('Consider cross-platform development (React Native/Flutter)');
      suggestions.push('Focus on core features and smooth UX');
      suggestions.push('Test on multiple devices');
    }

    // Technology-specific suggestions
    if (detectedTech.includes('react')) {
      suggestions.push('React is excellent for hackathons - consider Next.js for full-stack');
    }
    if (detectedTech.includes('python')) {
      suggestions.push('Python has great libraries - Flask is lightweight for APIs');
    }
    if (detectedTech.includes('node')) {
      suggestions.push('Node.js allows full-stack JavaScript - very efficient');
    }
    if (!detectedTech.length) {
      weaknesses.push('No specific technology mentioned');
      suggestions.push('Consider specifying your tech stack for better planning');
    }

    // Market and viability analysis
    if (marketKeywords.some(keyword => text.includes(keyword))) {
      strengths.push('Market awareness demonstrated');
    } else {
      suggestions.push('Consider who your target users are');
    }

    // Dynamic score-based feedback with more variation
    const scoreRanges = [
      { min: 85, feedback: ['🌟 Outstanding idea with exceptional potential!', '🏆 This could be a winning project!', '✨ Brilliant concept with strong execution potential!'], strengths: ['Excellent market potential', 'Clear value proposition', 'Strong technical feasibility'] },
      { min: 75, feedback: ['🎯 Excellent idea with strong potential!', '💪 Great concept with good chances of success!', '🚀 Strong idea with solid foundation!'], strengths: ['Well-defined concept', 'Good market fit', 'Achievable scope'] },
      { min: 65, feedback: ['👍 Good foundation with room for improvement', '💡 Solid idea that needs some refinement', '🔧 Promising concept with potential!'], strengths: ['Clear direction', 'Realistic scope'] },
      { min: 50, feedback: ['💭 Decent idea, needs more development', '🔍 Interesting concept but needs work', '📝 Good start, keep refining!'], weaknesses: ['Could be more specific', 'Needs clearer value proposition'] },
      { min: 35, feedback: ['⚠️ Idea needs significant refinement', '🔧 Concept requires major improvements', '📋 Good foundation, but needs more detail'], weaknesses: ['Too vague', 'Unclear target audience', 'Needs better problem definition'] },
      { min: 0, feedback: ['🚨 Idea needs complete rework', '🔄 Consider starting fresh', '💭 This concept needs major changes'], weaknesses: ['Too ambitious', 'Unclear direction', 'No clear problem solved'] }
    ];
    
    const scoreRange = scoreRanges.find(range => score >= range.min);
    if (scoreRange) {
      const randomFeedback = scoreRange.feedback[Math.floor(Math.random() * scoreRange.feedback.length)];
      feedback.push(randomFeedback);
      
      // Add some random strengths/weaknesses based on score
      if (scoreRange.strengths && Math.random() > 0.5) {
        const randomStrength = scoreRange.strengths[Math.floor(Math.random() * scoreRange.strengths.length)];
        if (!strengths.includes(randomStrength)) strengths.push(randomStrength);
      }
      
      if (scoreRange.weaknesses && Math.random() > 0.4) {
        const randomWeakness = scoreRange.weaknesses[Math.floor(Math.random() * scoreRange.weaknesses.length)];
        if (!weaknesses.includes(randomWeakness)) weaknesses.push(randomWeakness);
      }
    }
    
    // Add specific suggestions based on score range
    if (score < 50) {
      suggestions.push('Define the problem more clearly');
      suggestions.push('Specify your target audience');
      suggestions.push('Consider starting with a simpler version');
      if (Math.random() > 0.5) suggestions.push('Research existing solutions in this space');
    } else if (score < 70) {
      suggestions.push('Add more technical details');
      suggestions.push('Consider the user experience flow');
      if (Math.random() > 0.5) suggestions.push('Define your unique value proposition');
    }

    return {
      score: Math.min(100, Math.max(0, score)), // Ensure score is between 0-100
      feedback,
      suggestions,
      strengths,
      weaknesses,
      ideaType,
      detectedTech,
      complexity
    };
  };

  const askMentor = () => {
    if (userInput.trim()) {
      // Add user message
      const userMessage = {
        id: Date.now(),
        type: 'user',
        message: userInput,
        timestamp: new Date()
      };

      let response;
      let analysis = null;

      // Check if it's an idea submission or general question
      if (isIdeaSubmission(userInput)) {
        // Analyze the idea
        analysis = analyzeIdea(userInput);
        
        // Generate detailed idea analysis response
        response = `📊 **Idea Analysis Report:**\n\n`;
        response += `**Overall Score:** ${analysis.score}/100\n`;
        response += `**Project Type:** ${analysis.ideaType}\n`;
        response += `**Complexity:** ${analysis.complexity}\n`;
        if (analysis.detectedTech.length > 0) {
          response += `**Tech Stack:** ${analysis.detectedTech.join(', ')}\n`;
        }
        response += `\n`;
        
        if (analysis.strengths.length > 0) {
          response += `✅ **Strengths:**\n`;
          analysis.strengths.forEach(item => response += `• ${item}\n`);
          response += `\n`;
        }
        
        if (analysis.weaknesses.length > 0) {
          response += `⚠️ **Areas for Improvement:**\n`;
          analysis.weaknesses.forEach(item => response += `• ${item}\n`);
          response += `\n`;
        }
        
        response += `🎯 **Feedback:**\n`;
        analysis.feedback.forEach(item => response += `• ${item}\n`);
        
        if (analysis.suggestions.length > 0) {
          response += `\n💡 **Actionable Suggestions:**\n`;
          analysis.suggestions.forEach(item => response += `• ${item}\n`);
        }
        
        response += `\n🚀 **Recommended Next Steps:**\n`;
        if (analysis.score >= 70) {
          response += `• Start building your MVP immediately\n`;
          response += `• Create wireframes and user flow diagrams\n`;
          response += `• Set up your development environment\n`;
          response += `• Begin with core functionality only`;
        } else if (analysis.score >= 50) {
          response += `• Refine your idea description\n`;
          response += `• Research existing solutions\n`;
          response += `• Define your unique value proposition\n`;
          response += `• Consider simplifying the scope`;
        } else {
          response += `• Start with a simpler version of your idea\n`;
          response += `• Focus on solving one specific problem\n`;
          response += `• Research similar projects for inspiration\n`;
          response += `• Get feedback from potential users`;
        }
      } else {
        // Provide human-like response for general questions
        response = getHumanResponse(userInput);
      }

      const mentorMessage = {
        id: Date.now() + 1,
        type: 'mentor',
        message: response,
        timestamp: new Date(),
        analysis: analysis,
        isIdeaAnalysis: !!analysis
      };

      setConversation([...conversation, userMessage, mentorMessage]);
      setUserInput('');
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8 max-w-4xl mx-auto h-[600px] flex flex-col">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
          <span className="text-purple-600 text-lg">🤖</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">AI Mentor</h3>
      </div>

      {/* Conversation */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-3">
        {conversation.map(message => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-lg px-4 py-3 rounded-lg ${
                message.type === 'user'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-sm font-medium">
                  {message.type === 'user' ? 'You' : '🤖 AI Mentor'}
                </span>
                <span className={`text-xs ${
                  message.type === 'user' ? 'text-purple-100' : 'text-gray-500'
                }`}>
                  {formatTime(message.timestamp)}
                </span>
              </div>
              
              {message.type === 'mentor' && message.analysis ? (
                <div className="space-y-3">
                  {/* Score Display */}
                  <div className="bg-white p-3 rounded-lg border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-700">Idea Score</span>
                      <span className={`text-lg font-bold ${
                        message.analysis.score >= 70 ? 'text-green-600' :
                        message.analysis.score >= 50 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {message.analysis.score}/100
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          message.analysis.score >= 70 ? 'bg-green-500' :
                          message.analysis.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${message.analysis.score}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  {/* Analysis Details */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {message.analysis.ideaType}
                      </span>
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                        {message.analysis.complexity}
                      </span>
                      {message.analysis.detectedTech.map(tech => (
                        <span key={tech} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    {/* Strengths and Weaknesses */}
                    {message.analysis.strengths.length > 0 && (
                      <div className="mt-2">
                        <span className="text-xs font-semibold text-green-700">Strengths:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {message.analysis.strengths.slice(0, 2).map((strength, idx) => (
                            <span key={idx} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full border border-green-200">
                              {strength}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {message.analysis.weaknesses.length > 0 && (
                      <div className="mt-2">
                        <span className="text-xs font-semibold text-red-700">Areas to Improve:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {message.analysis.weaknesses.slice(0, 2).map((weakness, idx) => (
                            <span key={idx} className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full border border-red-200">
                              {weakness}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
              
              <div className="text-sm whitespace-pre-line">
                {message.message}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex space-x-2">
        <input
          type="text"
          placeholder="Describe your hackathon project idea..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && askMentor()}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={askMentor}
          disabled={!userInput.trim()}
          className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
        >
          🚀 Analyze
        </button>
      </div>

      {/* Example prompts */}
      <div className="mt-3">
        <p className="text-xs text-gray-500 mb-2">Try these examples:</p>
        <div className="space-y-2">
          <div>
            <p className="text-xs font-semibold text-gray-600 mb-1">💡 Idea Analysis:</p>
            <div className="flex flex-wrap gap-2">
              {[
                "AI-powered code review tool",
                "Blockchain voting system",
                "Social media analytics dashboard"
              ].map((example, index) => (
                <button
                  key={index}
                  onClick={() => setUserInput(example)}
                  className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-2 py-1 rounded transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-600 mb-1">❓ General Questions:</p>
            <div className="flex flex-wrap gap-2">
              {[
                "How should I manage my time?",
                "What tech stack should I use?",
                "How do I present my demo?"
              ].map((example, index) => (
                <button
                  key={index}
                  onClick={() => setUserInput(example)}
                  className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-2 py-1 rounded transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2 text-xs text-gray-500 text-center">
        🤖 Get intelligent analysis, scoring, and actionable suggestions for your hackathon idea
      </div>
    </div>
  );
};

export default AIMentor;
