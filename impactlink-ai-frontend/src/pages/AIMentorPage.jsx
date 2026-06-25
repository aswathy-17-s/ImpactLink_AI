import React, { useState, useEffect, useRef } from 'react';

const AIMentorPage = ({ userData }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hello! I'm your AI Mentor powered by ImpactLink AI. How can I help you today with your sustainability journey?",
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Unified function to handle API calls to the backend
  const handleSendMessage = async (textOverride = null) => {
    const messageText = textOverride || inputValue;
    if (!messageText.trim()) return;

    // 1. Add User Message to UI
    const userMsg = {
      id: messages.length + 1,
      type: 'user',
      text: messageText,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    if (!textOverride) setInputValue('');
    
    setIsLoading(true);

    try {
      // 2. Call the Flask Backend endpoint
      const response = await fetch('/api/mentor-roberta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: messageText }),
      });

      const data = await response.json();

      // 3. Handle Responses based on ai_routes.py logic
      if (response.ok) {
        addBotMessage(data.mentor_reply);
      } else if (response.status === 403) {
        // Handle RoBERTa safety flag
        addBotMessage(data.message || "⚠️ Content flagged as inappropriate.");
      } else {
        addBotMessage("System Error: " + (data.error || "Unable to reach mentor."));
      }
    } catch (error) {
      addBotMessage("Connection Error: Make sure your Flask server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const addBotMessage = (text) => {
    setMessages(prev => [...prev, {
      id: prev.length + 1,
      type: 'bot',
      text: text,
      timestamp: new Date(),
    }]);
  };

  const handleQuickAction = (action) => {
    handleSendMessage(action.title);
  };

  const quickActions = [
    { id: 1, icon: '🌍', title: 'Help me find eco-projects', color: '#10b981' },
    { id: 2, icon: '💡', title: 'Career advice for sustainability', color: '#f59e0b' },
    { id: 3, icon: '📈', title: 'How to increase my eco-points?', color: '#0ea5e9' },
  ];

  return (
    <div className="page-container mentor-page">
      <div className="mentor-header">
        <h1>🤖 AI Mentor</h1>
        <p>Powered by ImpactLink AI</p>
      </div>

      <div className="mentor-container">
        {messages.length === 1 && (
          <div className="quick-actions">
            {quickActions.map(action => (
              <div
                key={action.id}
                className="quick-action-card"
                style={{ backgroundColor: `${action.color}20`, borderLeft: `4px solid ${action.color}` }}
                onClick={() => handleQuickAction(action)}
              >
                <span className="action-icon">{action.icon}</span>
                <h4>{action.title}</h4>
              </div>
            ))}
          </div>
        )}

        <div className="chat-messages">
          {messages.map(message => (
            <div key={message.id} className={`message ${message.type}`}>
              <span className="message-avatar">{message.type === 'bot' ? '🤖' : (userData?.initial || 'U')}</span>
              <div className="message-content">
                <p>{message.text}</p>
                <span className="message-time">{message.timestamp.toLocaleTimeString()}</span>
              </div>
            </div>
          ))}
          {isLoading && <div className="message bot"><span className="message-avatar">🤖</span><div className="message-content">Typing...</div></div>}
          <div ref={messagesEndRef} />
        </div>

        <div className="mentor-input-area">
          <div className="input-wrapper">
            <input
              type="text"
              placeholder="Ask me anything..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isLoading}
              className="mentor-input"
            />
            <button onClick={() => handleSendMessage()} disabled={isLoading || !inputValue.trim()} className="mentor-send-btn">➤</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIMentorPage;