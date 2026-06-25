import React, { useState } from 'react';
import { timeAgo, formatFullDate } from '../utils/time';

import { API_BASE } from '../utils/api';

const CommentModal = ({ post, onClose, onRefresh }) => {
  const [commentText, setCommentText] = useState("");
  const [localComments, setLocalComments] = useState(post.comments ? [...post.comments] : []);

  // derive user from JWT to send with comment and for avatar
  const getCurrentUser = () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return 'User';
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.username || payload.name || (payload.email ? payload.email.split('@')[0] : 'User');
    } catch (e) { return 'User'; }
  };
  const currentUser = getCurrentUser();

  const submitComment = async () => {
    if (!commentText.trim()) return;
    try {
      const response = await fetch(`${API_BASE}/api/posts/${post._id}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: commentText, user: currentUser }),
        credentials: 'include'
      });
      if (response.ok) {
        const json = await response.json();
        // Optimistically add comment to local list using returned comment_id
        const newComment = {
          _id: json.comment_id || `temp-${Date.now()}`,
          user: currentUser,
          text: commentText,
          likes: 0,
          created_at: new Date().toISOString()
        };
        setLocalComments(prev => [newComment, ...prev]);
        setCommentText("");
        // Optionally refresh parent to update feed counts
        onRefresh();
      }
    } catch (error) { console.error("Error:", error); }
  };

  const likeComment = async (commentId) => {
    // Optimistic update
    setLocalComments(prev => prev.map(c => c._id === commentId ? { ...c, likes: (c.likes || 0) + 1 } : c));
    try {
      const response = await fetch(`${API_BASE}/api/posts/${post._id}/comments/${commentId}/like`, {
        method: 'POST',
        credentials: 'include'
      });
      if (!response.ok) {
        // revert
        setLocalComments(prev => prev.map(c => c._id === commentId ? { ...c, likes: Math.max((c.likes || 1) - 1, 0) } : c));
      } else {
        // optional: refresh parent to sync
        onRefresh();
      }
    } catch (e) {
      console.error('Like comment error', e);
      setLocalComments(prev => prev.map(c => c._id === commentId ? { ...c, likes: Math.max((c.likes || 1) - 1, 0) } : c));
    }
  };


  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="comment-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Comments</h2>
          <button className="close-btn" onClick={onClose} style={{ fontSize: '24px', background: 'none' }}>&times;</button>
        </div>

        {/* Original Post Preview (Top of Modal) */}
        <div className="post-preview-in-modal">
          <div style={{ display: 'flex', gap: '12px', marginBottom: '10px', alignItems: 'center' }}>
            <div className="avatar" style={{ background: '#00c853' }}>
              {(post.author_name || 'U')[0].toUpperCase()}
            </div>
            <strong>{post.author_name || 'User'}</strong>
            <small style={{ marginLeft: '12px', color: 'gray' }} title={post.created_at ? formatFullDate(post.created_at) : ''}>{post.created_at ? timeAgo(post.created_at) : ''}</small>
          </div>
          <p style={{ fontSize: '0.95rem', color: '#444' }}>{post.content}</p>
        </div>

        {/* Comments List */}
        <div className="comments-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
          {localComments.map((c, index) => (
            <div key={c._id || index} className="comment-item">
              <div className="avatar" style={{ background: '#d500f9', width: '35px', height: '35px' }}>
                {(c.user || 'U')[0].toUpperCase()}
              </div>
              <div className="comment-bubble">
                <p className="comment-user">{c.user}</p>
                <p className="comment-text" style={{ margin: 0 }}>{c.text}</p>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
                   <button className="action-btn" onClick={() => c._id && !String(c._id).startsWith('temp-') ? likeComment(c._id) : onRefresh() }>❤️ {c.likes || 0}</button>
                   <span style={{ fontSize: '0.75rem', color: 'gray' }} title={c.created_at ? formatFullDate(c.created_at) : ''}>{c.created_at ? `${timeAgo(c.created_at)} · ${formatFullDate(c.created_at)}` : 'Just now'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="comment-input-wrapper">
          <div className="avatar" style={{ width: '35px', height: '35px', background: '#00c853' }}>{currentUser[0].toUpperCase()}</div>
          <input 
            placeholder="Write a comment..." 
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button 
            onClick={submitComment} 
            style={{ background: '#69dbb1', border: 'none', borderRadius: '50%', width: '35px', height: '35px', color: 'white' }}
          >
            send
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentModal;