import React, { useState, useEffect } from 'react';
import { API_BASE } from '../utils/api';

const CreatePostModal = ({ onClose, onSubmit, initialType = 'project' }) => {
  const [content, setContent] = useState('');
  const [type, setType] = useState(initialType || 'project');
  const [exchangeMode, setExchangeMode] = useState('donate'); // Default mode
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (initialType) setType(initialType);
  }, [initialType]);

  // Updates description based on selection
  const handleTypeChange = (newType) => {
    setType(newType);
    if (newType === 'exchange') {
      setContent(`I am offering this item for ${exchangeMode}. Details: `);
    } else {
      setContent('');
    }
  };

  const handleModeChange = (mode) => {
    setExchangeMode(mode);
    setContent(`I am offering this item for ${mode}. Details: `);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async () => {
    if (!content.trim()) return alert("Please enter description");

    const formData = new FormData();
    formData.append('content', content);
    formData.append('type', type);
    if (type === 'exchange') formData.append('exchange_mode', exchangeMode);
    if (image) formData.append('image', image);

    // Attach author name from JWT so backend can store the correct poster
    try {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          const name = payload.username || payload.name || (payload.email ? payload.email.split('@')[0] : undefined);
          if (name) formData.append('author_name', name);
        } catch (e) {
          console.warn('Could not parse token for author name');
        }
      }
    } catch (e) {
      console.warn('Failed to attach author name', e);
    }

    try {
      const response = await fetch(`${API_BASE}/api/posts`, {
        method: 'POST',
        body: formData,
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
        credentials: 'include'
      });

      if (response.ok) {
        onSubmit();
        onClose();
      }
    } catch (error) {
      console.error("Post failed", error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="auth-card" style={{ maxWidth: '500px', background: '#fff' }}>
        <span className="close-modal-btn" onClick={onClose}>&times;</span>
        <h2 className="auth-heading">Create Post</h2>

        <div className="auth-input-group">
          <label>Post Category</label>
          <div className="role-selector">
            {['project', 'exchange', 'event'].map(t => (
              <div key={t} 
                className={`role-option ${type === t ? 'selected' : ''}`} 
                onClick={() => handleTypeChange(t)}
              >
                {t.toUpperCase()}
              </div>
            ))}
          </div>
        </div>

        {/* SHOW OPTIONS ONLY IF EXCHANGE IS SELECTED */}
        {type === 'exchange' && (
          <div className="auth-input-group animate-slide-up">
            <label>I want to:</label>
            <div className="sub-selector">
              {['sell', 'rent', 'donate'].map(mode => (
                <div key={mode} 
                  className={`mode-option ${exchangeMode === mode ? 'selected' : ''}`} 
                  onClick={() => handleModeChange(mode)}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="auth-input-group">
          <label>Description</label>
          <textarea 
            className="otp-field" 
            style={{ width: '100%', height: '120px', textAlign: 'left', padding: '15px', resize: 'vertical', minHeight: '100px' }}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
          />
        </div>

        <div className="auth-input-group">
          <label>Image</label>
          <input 
            type="file" 
            onChange={handleImageChange} 
            accept="image/*"
            style={{ padding: '10px', cursor: 'pointer' }}
          />
          {preview && (
            <div style={{ marginTop: '15px', maxWidth: '100%' }}>
              <img 
                src={preview} 
                style={{ 
                  width: '100%',
                  maxWidth: '200px',
                  height: 'auto',
                  maxHeight: '200px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0'
                }} 
                alt="Preview"
              />
            </div>
          )}
        </div>

        <button className="auth-primary-btn" onClick={handleSubmit} style={{ background: '#00c853', minHeight: '44px' }}>
          Post Now
        </button>
      </div>
    </div>
  );
};

export default CreatePostModal;