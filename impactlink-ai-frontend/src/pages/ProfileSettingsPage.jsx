import React, { useState, useEffect } from 'react';
import { timeAgo, formatFullDate } from '../utils/time';
import { API_BASE } from '../utils/api';
import '../styles/profile.css';

const ProfileSettingsPage = ({ userData, onClose }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [userProfile, setUserProfile] = useState(null);
  const [userPosts, setUserPosts] = useState([]);
  const [editingProfile, setEditingProfile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  
  const [formData, setFormData] = useState({
    username: userData?.name || '',
    bio: '',
    location: '',
    interests: [],
    avatar_url: ''
  });

  // Helper function to safely extract user ID from token
  const getUserIdFromToken = () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.warn("No token found in localStorage");
        return null;
      }
      
      const payload = JSON.parse(atob(token.split('.')[1]));
      const userId = payload.id || payload.user_id || payload._id;
      
      if (!userId) {
        console.warn("No user ID found in token payload:", payload);
        return null;
      }
      
      console.log("Extracted user ID:", userId);
      return userId;
    } catch (error) {
      console.error("Error parsing token:", error);
      return null;
    }
  };

  // Fetch user profile and posts
  useEffect(() => {
    fetchUserProfile();
    fetchUserPosts();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const userId = getUserIdFromToken();
      if (!userId) {
        console.error("Cannot fetch profile: user ID is not available");
        setIsLoading(false);
        return;
      }
      
      const response = await fetch(`${API_BASE}/api/users/${userId}/profile`, {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        setUserProfile(data);
        setFormData({
          username: data.username || userData?.name || '',
          bio: data.bio || '',
          location: data.location || '',
          interests: data.interests || [],
          avatar_url: data.avatar_url || ''
        });
      } else {
        console.error(`Failed to fetch profile: ${response.status}`);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUserPosts = async () => {
    try {
      const userId = getUserIdFromToken();
      if (!userId) {
        console.error("Cannot fetch posts: user ID is not available");
        return;
      }
      
      const response = await fetch(`${API_BASE}/api/users/${userId}/posts`, {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        setUserPosts(Array.isArray(data) ? data : []);
      } else {
        console.error(`Failed to fetch posts: ${response.status}`);
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    try {
      const userId = getUserIdFromToken();
      if (!userId) {
        alert('❌ User ID not found. Please log in again.');
        return;
      }
      
      const response = await fetch(`${API_BASE}/api/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setEditingProfile(false);
        fetchUserProfile();
        alert('✅ Profile updated successfully!');
      } else {
        alert('❌ Failed to update profile');
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert('Error updating profile');
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    
    try {
      const response = await fetch(`${API_BASE}/api/posts/${postId}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        setUserPosts(userPosts.filter(p => p._id !== postId));
        alert('✅ Post deleted successfully!');
      } else {
        alert('❌ Failed to delete post');
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const handleEditPost = async (postId) => {
    if (!editingPost || editingPost.id !== postId) return;
    
    try {
      const response = await fetch(`${API_BASE}/api/posts/${postId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          title: editingPost.title,
          content: editingPost.content,
          category: editingPost.category,
          tags: editingPost.tags || []
        })
      });
      
      if (response.ok) {
        setEditingPost(null);
        fetchUserPosts();
        alert('✅ Post updated successfully!');
      } else {
        alert('❌ Failed to update post');
      }
    } catch (error) {
      console.error("Error updating post:", error);
    }
  };

  const handleAddInterest = () => {
    const interest = prompt('Enter interest:');
    if (interest) {
      setFormData({
        ...formData,
        interests: [...formData.interests, interest]
      });
    }
  };

  const handleRemoveInterest = (index) => {
    setFormData({
      ...formData,
      interests: formData.interests.filter((_, i) => i !== index)
    });
  };

  if (isLoading) {
    return <div className="profile-loading">Loading profile...</div>;
  }

  return (
    <div className="profile-settings-container">
      <button className="profile-close-btn" onClick={onClose}>✕</button>
      
      <div className="profile-header">
        <div className="profile-avatar-section">
          <div className="profile-avatar-large">
            {formData.avatar_url ? (
              <img src={formData.avatar_url} alt="Profile" />
            ) : (
              <span>{(formData.username || 'U')[0].toUpperCase()}</span>
            )}
          </div>
          <div className="profile-header-info">
            <h1>{formData.username}</h1>
            <p className="profile-stats">
              <span>📝 {userPosts.length} Posts</span>
              <span>❤️ {userProfile?.likes_received || 0} Likes</span>
              <span>🏆 {userProfile?.eco_points || 0} Eco Points</span>
            </p>
          </div>
        </div>
      </div>

      <div className="profile-tabs">
        <button 
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          ⚙️ Profile Settings
        </button>
        <button 
          className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
          onClick={() => setActiveTab('posts')}
        >
          📝 My Posts ({userPosts.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => setActiveTab('activity')}
        >
          📊 Activity
        </button>
      </div>

      <div className="profile-content">
        {/* ====== PROFILE TAB ====== */}
        {activeTab === 'profile' && (
          <div className="profile-tab-content">
            {editingProfile ? (
              <form onSubmit={handleProfileUpdate} className="profile-form">
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    placeholder="Your name"
                  />
                </div>

                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    value={formData.bio}
                    onChange={(e) => setFormData({...formData, bio: e.target.value})}
                    placeholder="Tell us about yourself..."
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="Your location"
                  />
                </div>

                <div className="form-group">
                  <label>Avatar URL</label>
                  <input
                    type="url"
                    value={formData.avatar_url}
                    onChange={(e) => setFormData({...formData, avatar_url: e.target.value})}
                    placeholder="https://..."
                  />
                </div>

                <div className="form-group">
                  <label>Interests</label>
                  <div className="interests-container">
                    {formData.interests.map((interest, idx) => (
                      <div key={idx} className="interest-tag">
                        <span>{interest}</span>
                        <button 
                          type="button"
                          onClick={() => handleRemoveInterest(idx)}
                          className="remove-interest"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <button 
                      type="button"
                      onClick={handleAddInterest}
                      className="add-interest-btn"
                    >
                      + Add Interest
                    </button>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="save-btn">💾 Save Changes</button>
                  <button 
                    type="button"
                    onClick={() => setEditingProfile(false)}
                    className="cancel-btn"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="profile-view">
                <div className="profile-field">
                  <label>Bio</label>
                  <p>{formData.bio || 'No bio added yet'}</p>
                </div>

                <div className="profile-field">
                  <label>Location</label>
                  <p>{formData.location || 'Not specified'}</p>
                </div>

                <div className="profile-field">
                  <label>Interests</label>
                  <div className="interests-display">
                    {formData.interests.length > 0 ? (
                      formData.interests.map((interest, idx) => (
                        <span key={idx} className="interest-badge">{interest}</span>
                      ))
                    ) : (
                      <p>No interests added yet</p>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => setEditingProfile(true)}
                  className="edit-profile-btn"
                >
                  ✏️ Edit Profile
                </button>
              </div>
            )}
          </div>
        )}

        {/* ====== POSTS TAB ====== */}
        {activeTab === 'posts' && (
          <div className="profile-posts-tab">
            {userPosts.length === 0 ? (
              <div className="empty-state">
                <p>📭 You haven't created any posts yet</p>
              </div>
            ) : (
              <div className="posts-list">
                {userPosts.map(post => (
                  <div key={post._id} className="editable-post-card">
                    {editingPost?.id === post._id ? (
                      // Edit Mode
                      <div className="edit-post-form">
                        <input
                          type="text"
                          value={editingPost.title}
                          onChange={(e) => setEditingPost({...editingPost, title: e.target.value})}
                          placeholder="Post title"
                          className="edit-post-title"
                        />
                        <textarea
                          value={editingPost.content}
                          onChange={(e) => setEditingPost({...editingPost, content: e.target.value})}
                          placeholder="Post content"
                          className="edit-post-content"
                        />
                        <input
                          type="text"
                          value={editingPost.category}
                          onChange={(e) => setEditingPost({...editingPost, category: e.target.value})}
                          placeholder="Category"
                          className="edit-post-category"
                        />
                        <div className="edit-actions">
                          <button 
                            onClick={() => handleEditPost(post._id)}
                            className="save-edit-btn"
                          >
                            💾 Save
                          </button>
                          <button 
                            onClick={() => setEditingPost(null)}
                            className="cancel-edit-btn"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      // View Mode
                      <>
                        <div className="post-header-info">
                          <span className={`badge ${post.type || 'project'}`}>
                            {post.type || 'Project'}
                          </span>
                          <span className="post-date">
                            {new Date(post.created_at).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric'
                            })} at {new Date(post.created_at).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>

                        <h3 className="post-title">{post.title || 'Untitled'}</h3>
                        <p className="post-body">{post.content}</p>

                        <div className="post-stats">
                          <span>❤️ {post.likes || 0} likes</span>
                          <span>💬 {post.comments?.length || 0} comments</span>
                        </div>

                        <div className="post-controls">
                          <button 
                            onClick={() => setEditingPost({
                              id: post._id,
                              title: post.title,
                              content: post.content,
                              category: post.category
                            })}
                            className="edit-btn"
                          >
                            ✏️ Edit
                          </button>
                          <button 
                            onClick={() => handleDeletePost(post._id)}
                            className="delete-btn"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ====== ACTIVITY TAB ====== */}
        {activeTab === 'activity' && (
          <div className="profile-activity-tab">
            <div className="activity-stats-grid">
              <div className="activity-stat">
                <h4>📝 Total Posts</h4>
                <p className="stat-value">{userPosts.length}</p>
              </div>
              <div className="activity-stat">
                <h4>❤️ Total Likes</h4>
                <p className="stat-value">
                  {userPosts.reduce((sum, p) => sum + (p.likes || 0), 0)}
                </p>
              </div>
              <div className="activity-stat">
                <h4>💬 Total Comments</h4>
                <p className="stat-value">
                  {userPosts.reduce((sum, p) => sum + (p.comments?.length || 0), 0)}
                </p>
              </div>
              <div className="activity-stat">
                <h4>🏆 Eco Points</h4>
                <p className="stat-value">{userProfile?.eco_points || 0}</p>
              </div>
            </div>

            <div className="activity-timeline">
              <h3>📊 Recent Activity</h3>
              {userPosts.length === 0 ? (
                <p>No activity yet</p>
              ) : (
                <div className="timeline">
                  {userPosts.slice(0, 5).map(post => (
                    <div key={post._id} className="timeline-item">
                      <div className="timeline-time">
                        {new Date(post.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                      <div className="timeline-content">
                        <p>Posted <strong>{post.title || 'a project'}</strong></p>
                        <p className="timeline-meta">{post.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileSettingsPage;