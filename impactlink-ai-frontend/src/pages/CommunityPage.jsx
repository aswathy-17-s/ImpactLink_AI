import React, { useState, useEffect } from 'react';
import { API_BASE } from '../utils/api';

const CommunityPage = ({ userData }) => {
  const [discussions, setDiscussions] = useState([]);
  const [newDiscussion, setNewDiscussion] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [showNewDiscussionForm, setShowNewDiscussionForm] = useState(false);

  const topics = ['all', 'sustainability', 'projects', 'exchanges', 'tips', 'announcements'];

  const mockDiscussions = [
    {
      _id: '1',
      title: 'Best practices for sustainable living in college',
      author: 'GreenHero',
      avatar: '🌍',
      topic: 'sustainability',
      content: 'I've been trying to reduce my carbon footprint on campus. What are some easy ways to get started?',
      replies: 23,
      likes: 45,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      pinned: true
    },
    {
      _id: '2',
      title: 'Looking for teammates for Ocean Cleanup Project',
      author: 'EcoDev',
      avatar: '👨‍💻',
      topic: 'projects',
      content: 'Starting an ocean cleanup initiative next month. Looking for passionate volunteers!',
      replies: 12,
      likes: 34,
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      pinned: false
    },
    {
      _id: '3',
      title: 'Selling used textbooks - Affordable and eco-friendly',
      author: 'Sustain99',
      avatar: '♻️',
      topic: 'exchanges',
      content: 'I have several textbooks from last semester. Great condition! DM for details.',
      replies: 8,
      likes: 19,
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      pinned: false
    },
    {
      _id: '4',
      title: 'Quick tip: Composting at home',
      author: 'TreeTalker',
      avatar: '🌳',
      topic: 'tips',
      content: 'Here\'s a simple 5-step guide to start composting in your dorm room...',
      replies: 15,
      likes: 52,
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      pinned: false
    },
    {
      _id: '5',
      title: 'Important: Campus plastic ban starts next month!',
      author: 'Admin',
      avatar: '📢',
      topic: 'announcements',
      content: 'The campus administration has announced a ban on single-use plastics starting next month.',
      replies: 31,
      likes: 89,
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      pinned: true
    }
  ];

  useEffect(() => {
    const fetchDiscussions = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `${API_BASE}/api/community/discussions?topic=${selectedTopic}`,
          { credentials: 'include' }
        );
        const data = await response.json();
        setDiscussions(data.discussions || mockDiscussions);
      } catch (error) {
        console.error('Error fetching discussions:', error);
        setDiscussions(mockDiscussions);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDiscussions();
  }, [selectedTopic]);

  const handleCreateDiscussion = async (e) => {
    e.preventDefault();
    if (!newDiscussion.trim()) return;

    try {
      const response = await fetch(`${API_BASE}/api/community/discussions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          title: newDiscussion.split('\n')[0],
          content: newDiscussion,
          topic: selectedTopic
        })
      });

      if (response.ok) {
        const data = await response.json();
        setDiscussions([data.discussion, ...discussions]);
        setNewDiscussion('');
        setShowNewDiscussionForm(false);
        alert('✅ Discussion created successfully!');
      }
    } catch (error) {
      console.error('Error creating discussion:', error);
      alert('Failed to create discussion');
    }
  };

  const handleReply = (discussionId) => {
    alert('Reply feature coming soon!');
  };

  const formatTime = (date) => {
    const hours = Math.floor((Date.now() - date) / (60 * 60 * 1000));
    if (hours < 1) return 'just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="page-container community-page">
      <div className="community-header">
        <h1>💬 Community Discussions</h1>
        <p>Connect, share ideas, and build together</p>
        <button 
          className="btn-primary new-discussion-btn"
          onClick={() => setShowNewDiscussionForm(!showNewDiscussionForm)}
        >
          ✍️ Start Discussion
        </button>
      </div>

      {showNewDiscussionForm && (
        <div className="new-discussion-form">
          <h3>Start a New Discussion</h3>
          <form onSubmit={handleCreateDiscussion}>
            <textarea
              placeholder="What's on your mind? Share your ideas, questions, or tips..."
              value={newDiscussion}
              onChange={(e) => setNewDiscussion(e.target.value)}
              rows="5"
              className="discussion-textarea"
            />
            <div className="form-actions">
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="topic-select"
              >
                {topics.map(topic => (
                  <option key={topic} value={topic}>
                    {topic.charAt(0).toUpperCase() + topic.slice(1)}
                  </option>
                ))}
              </select>
              <button type="submit" className="btn-primary">Post Discussion</button>
              <button 
                type="button"
                className="btn-secondary"
                onClick={() => setShowNewDiscussionForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="community-filters">
        <h4>Filter by Topic:</h4>
        <div className="topic-chips">
          {topics.map(topic => (
            <button
              key={topic}
              className={`topic-chip ${selectedTopic === topic ? 'active' : ''}`}
              onClick={() => setSelectedTopic(topic)}
            >
              {topic === 'all' && '📌'}
              {topic === 'sustainability' && '🌍'}
              {topic === 'projects' && '🎯'}
              {topic === 'exchanges' && '♻️'}
              {topic === 'tips' && '💡'}
              {topic === 'announcements' && '📢'}
              {' ' + topic.charAt(0).toUpperCase() + topic.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="discussions-container">
        {isLoading ? (
          <div className="loading-message">Loading discussions...</div>
        ) : discussions.length === 0 ? (
          <div className="empty-state">
            <p>📭 No discussions yet. Be the first to start one!</p>
          </div>
        ) : (
          <div className="discussions-list">
            {discussions.map((discussion) => (
              <div 
                key={discussion._id} 
                className={`discussion-card ${discussion.pinned ? 'pinned' : ''}`}
              >
                {discussion.pinned && <span className="pinned-badge">📌 Pinned</span>}
                
                <div className="discussion-header">
                  <div className="author-info">
                    <span className="author-avatar">{discussion.avatar}</span>
                    <div>
                      <h3 className="discussion-title">{discussion.title}</h3>
                      <p className="discussion-meta">
                        by <strong>{discussion.author}</strong> • {formatTime(discussion.timestamp)}
                      </p>
                    </div>
                  </div>
                  <span className="topic-badge">{discussion.topic}</span>
                </div>

                <p className="discussion-content">{discussion.content}</p>

                <div className="discussion-stats">
                  <span className="stat">
                    <span className="icon">💬</span>
                    <span className="count">{discussion.replies} replies</span>
                  </span>
                  <span className="stat">
                    <span className="icon">❤️</span>
                    <span className="count">{discussion.likes} likes</span>
                  </span>
                </div>

                <div className="discussion-actions">
                  <button 
                    className="action-btn"
                    onClick={() => handleReply(discussion._id)}
                  >
                    💬 Reply
                  </button>
                  <button className="action-btn">
                    ❤️ Like
                  </button>
                  <button className="action-btn">
                    🔗 Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityPage;
