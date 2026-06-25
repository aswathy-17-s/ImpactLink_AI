import React, { useState, useEffect } from 'react';
import { timeAgo, formatFullDate } from '../utils/time';
import ChatInterface from '../components/ChatInterface';
import CreatePostModal from '../components/CreatePostModal';
import CommentModal from '../components/CommentModal';
import ProfileSettingsPage from './ProfileSettingsPage';
import ProjectsPage from './ProjectsPage';
import ExchangesPage from './ExchangesPage';
import EventsPage from './EventsPage';
import AIMentorPage from './AIMentorPage';
import { API_BASE } from '../utils/api';

const StudentDashboard = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState('feed');
  const [posts, setPosts] = useState([]);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPostForComments, setSelectedPostForComments] = useState(null);
  const [timeNow, setTimeNow] = useState(Date.now());
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 1024);
  const [showProfileSettings, setShowProfileSettings] = useState(false);
  
  const [userData, setUserData] = useState({ 
    name: 'User', 
    email: '', 
    initial: 'U' 
  });
  const [postModalInitialType, setPostModalInitialType] = useState('project');

  // Update time every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => setTimeNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  // Load User Data from JWT
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        let displayName = payload.username || payload.name || "User"; 
        if ((displayName === 'User' || !displayName) && payload.email) {
          displayName = payload.email.split('@')[0];
        }
        setUserData({
          name: displayName,
          email: payload.email,
          initial: displayName[0]?.toUpperCase() || 'U'
        });
      } catch (e) {
        console.error("Token parsing error", e);
      }
    }
  }, []);

  // Fetch Posts with debounce
  const fetchPosts = async (query = '') => {
    setIsLoading(true);
    try {
      const url = query 
        ? `${API_BASE}/api/search?q=${encodeURIComponent(query)}`
        : `${API_BASE}/api/posts`;
      
      const response = await fetch(url, { credentials: 'include' });
      const data = await response.json();
      
      // Handle both success and error responses
      if (!response.ok) {
        console.warn(`API returned ${response.status}:`, data);
        setPosts([]);
      } else if (Array.isArray(data)) {
        setPosts(data);
      } else {
        console.warn("API response is not an array:", data);
        setPosts([]);
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
      setPosts([]);
    } finally {
      setIsLoading(false);
    }
  }; 

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery), 350);
    return () => clearTimeout(t);
  }, [searchQuery]);

  useEffect(() => {
    fetchPosts(debouncedQuery);
  }, [debouncedQuery]);

  const [animatingLike, setAnimatingLike] = useState(null);

  const handleSectionChange = (section) => {
    setActiveSection(section);
    if (window.innerWidth <= 1024) {
      setSidebarOpen(false);
    }
  };

  const handleLike = async (postId) => {
    setPosts(prev => prev.map(p => p._id === postId ? { ...p, likes: (p.likes || 0) + 1 } : p));
    setAnimatingLike(postId);
    setTimeout(() => setAnimatingLike(null), 500);

    try {
      const response = await fetch(`${API_BASE}/api/posts/${postId}/like`, { 
        method: 'POST',
        credentials: 'include'
      });
      if (!response.ok) {
        setPosts(prev => prev.map(p => p._id === postId ? { ...p, likes: Math.max((p.likes || 1) - 1, 0) } : p));
      }
    } catch (error) {
      console.error("Like error", error);
      setPosts(prev => prev.map(p => p._id === postId ? { ...p, likes: Math.max((p.likes || 1) - 1, 0) } : p));
    }
  }; 

  return (
    <div className="dashboard-layout">
      {/* SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-top">
          <div className="logo-container">
            <div className="logo-square">
              <img src="/logo.png" alt="ImpactLink AI" />
            </div>
            <div className="logo-text">
              <h2>ImpactLink</h2>
              <p>Eco Platform</p>
            </div>
          </div>
            
          <nav className="sidebar-menu">
            <div className={`menu-item ${activeSection === 'feed' ? 'active' : ''}`} onClick={() => handleSectionChange('feed')}>
               🏠 Home
            </div>
            <div className={`menu-item ${activeSection === 'messages' ? 'active' : ''}`} onClick={() => handleSectionChange('messages')}>
               💬 Messages
            </div>
            <div className={`menu-item ${activeSection === 'projects' ? 'active' : ''}`} onClick={() => handleSectionChange('projects')}>
               🌿 Projects
            </div>
            <div className={`menu-item ${activeSection === 'exchanges' ? 'active' : ''}`} onClick={() => handleSectionChange('exchanges')}>
               🔄 Exchanges
            </div>
            <div className={`menu-item ${activeSection === 'mentor' ? 'active' : ''}`} onClick={() => handleSectionChange('mentor')}>
               🤖 AI Mentor
            </div>
            <div className={`menu-item ${activeSection === 'events' ? 'active' : ''}`} onClick={() => handleSectionChange('events')}>
               📅 Events
            </div>
            <div className={`menu-item ${activeSection === 'community' ? 'active' : ''}`} onClick={() => handleSectionChange('community')}>
               👥 Community
            </div>
            <div className={`menu-item ${activeSection === 'leaderboard' ? 'active' : ''}`} onClick={() => handleSectionChange('leaderboard')}>
               🏆 Leaderboard
            </div>
          </nav>
        </div>
        <div className="sidebar-footer">
          <div className="user-profile-card">
            <div className="avatar">{userData.initial}</div>
            <div>
              <p>{userData.name}</p>
              <p>{userData.email}</p>
            </div>
          </div>
          <button 
            className="settings-btn"
            onClick={() => setShowProfileSettings(true)}
            title="Profile Settings"
          >
            ⚙️ Settings
          </button>
          <button className="auth-primary-btn logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </aside>

      {/* Sidebar Backdrop Overlay for Mobile */}
      {sidebarOpen && (
        <div 
          className="sidebar-backdrop" 
          onClick={() => setSidebarOpen(false)}
          style={{ display: 'block' }}
        />
      )}

      {/* MAIN CONTENT */}
      <main className="main-content">
        {/* Hamburger Menu Button for Mobile */}
        <button 
          className="hamburger-menu" 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle sidebar"
        >
          ☰
        </button>
        
        {/* Route content based on activeSection */}
        {activeSection === 'messages' && (
          <ChatInterface />
        )}

        {activeSection === 'feed' && (
          <div className="animate-fade-in" style={{ width: '100%' }}>
            <div className="feed-inner">
              {/* HEADER AREA */}
              <div className="feed-header">
                <div className="feed-header-left">
                  <h1>Campus Feed</h1>
                  <p>Real-time updates from your eco-community</p>
                </div> 

                <div className="feed-header-right">
                  <div className="feed-search-wrapper">
                    <span className="search-icon" aria-hidden>🔍</span>
                    <input 
                      type="text" 
                      placeholder="Search posts..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                      <button className="clear-btn" onClick={() => setSearchQuery('')} aria-label="Clear search">✕</button>
                    )}
                    {debouncedQuery && isLoading && (
                      <span className="search-spinner" aria-hidden></span>
                    )}
                  </div>
                  <button 
                    className="auth-primary-btn create-post-btn"
                    onClick={() => { setPostModalInitialType('project'); setIsPostModalOpen(true); }}
                  >
                    + Create Post
                  </button>
                </div>
              </div>

              {/* QUICK CREATE (inline card like the design) */}
              <div className="quick-create-card">
                <div className="qc-left">
                  <div className="avatar">{userData.initial}</div>
                </div>
                <div className="qc-middle" onClick={() => { setPostModalInitialType('project'); setIsPostModalOpen(true); }}>
                  <div className="qc-placeholder">Share your eco-impact...</div>
                  <div className="qc-pills">
                    <button className="pill exchange" onClick={(e) => { e.stopPropagation(); setPostModalInitialType('exchange'); setIsPostModalOpen(true); }}>Exchange</button>
                    <button className="pill event" onClick={(e) => { e.stopPropagation(); setPostModalInitialType('event'); setIsPostModalOpen(true); }}>Event</button>
                    <button className="pill project" onClick={(e) => { e.stopPropagation(); setPostModalInitialType('project'); setIsPostModalOpen(true); }}>Project</button>
                  </div>
                </div>
                <div className="qc-right" />
              </div>

              {/* POST LIST */}
              <div className="feed-list">
                {isLoading ? (
                  <p>Loading your feed...</p>
                ) : posts.length === 0 ? (
                  <p>No posts found. Be the first to share!</p>
                ) : (
                  posts.map((post) => {
                    const rawAuthor = post.author_name || post.user || post.user_name || post.author || 'User';
                    const getDisplayName = (raw) => {
                      if (!raw) return 'User';
                      if (raw.includes('@')) return raw.split('@')[0];
                      return raw;
                    };
                    const author = getDisplayName(rawAuthor);

                    return (
                      <div key={post._id} className={`post-card type-${post.type || 'project'}`}>
                        <span className={`badge ${post.type || 'project'}`}>
                          {post.type || 'Project'}
                        </span>
                        
                        <div className="post-header">
                          <div className="avatar">{author[0].toUpperCase()}</div>
                          <div style={{ marginLeft: '12px' }}>
                            <h4 style={{ margin: 0 }}>{author}</h4>
                            <small style={{ color: 'gray' }} title={post.created_at ? formatFullDate(post.created_at) : ''}>
                              {post.created_at ? `${timeAgo(post.created_at)} · ${formatFullDate(post.created_at)}` : 'Recent'}
                            </small>
                          </div>
                        </div>

                        <div className="post-content">
                          <p>{post.content}</p>
                          {post.image && (
                            <img 
                              src={`${API_BASE}/static/uploads/${post.image}`} 
                              alt="Post" 
                              className="post-image"
                            />
                          )}
                        </div>

                        <div className="post-actions">
                          <button className={`action-btn like-btn ${animatingLike === post._id ? 'pulse' : ''}`} onClick={() => handleLike(post._id)}>
                            <span className="heart">❤️</span> <span>{post.likes || 0}</span>
                          </button>
                          <button className="action-btn" onClick={() => setSelectedPostForComments(post)}>
                            💬 {post.comments?.length || 0}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}

        {activeSection === 'projects' && (
          <ProjectsPage userData={userData} />
        )}

        {activeSection === 'exchanges' && (
          <ExchangesPage userData={userData} />
        )}

        {activeSection === 'events' && (
          <EventsPage userData={userData} />
        )}

        {activeSection === 'mentor' && (
          <AIMentorPage userData={userData} />
        )}

        {activeSection === 'community' && (
          <div className="page-container">
            <div className="page-header">
              <h1>👥 Community</h1>
              <p>Connect with eco-conscious individuals</p>
            </div>
            <div className="empty-state">
              <p>👷 Community page coming soon!</p>
            </div>
          </div>
        )}

        {activeSection === 'leaderboard' && (
          <div className="page-container">
            <div className="page-header">
              <h1>🏆 Leaderboard</h1>
              <p>Top eco-contributors this month</p>
            </div>
            <div className="empty-state">
              <p>👷 Leaderboard coming soon!</p>
            </div>
          </div>
        )}
      </main>

      {/* MODALS */}
      {isPostModalOpen && (
        <CreatePostModal 
          initialType={postModalInitialType}
          onClose={() => setIsPostModalOpen(false)} 
          onSubmit={fetchPosts} 
        />
      )}

      {selectedPostForComments && (
        <CommentModal 
          post={selectedPostForComments} 
          onClose={() => setSelectedPostForComments(null)} 
          onRefresh={fetchPosts}
        />
      )}

      {showProfileSettings && (
        <div className="modal-overlay" onClick={() => setShowProfileSettings(false)}>
          <div className="modal-content profile-modal" onClick={(e) => e.stopPropagation()}>
            <ProfileSettingsPage 
              userData={userData}
              onClose={() => setShowProfileSettings(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;