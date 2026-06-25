import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import { API_BASE } from '../utils/api';

const ChatInterface = () => {
  const [contacts, setContacts] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState({});
  const [selectedUser, setSelectedUser] = useState(null);
  const selectedUserRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [typingMap, setTypingMap] = useState({});
  const socketRef = useRef(null);
  const messagesRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const getCurrentUser = () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return 'Anonymous';
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.username || payload.name || (payload.email ? payload.email.split('@')[0] : 'Anonymous');
    } catch (e) { return 'Anonymous'; }
  };

  useEffect(() => {
    const username = getCurrentUser();
    // fetch contacts (users) with last message & unread counts
    fetch(`${API_BASE}/chat/contacts?user=${encodeURIComponent(username)}`)
      .then(r => r.json())
      .then(list => setContacts(list || []))
      .catch(() => setContacts([]));

    // connect socket once
    const socket = io(API_BASE);
    socketRef.current = socket;

    socket.on('connect', () => {
      socket.emit('identify', { username });
    });

    socket.on('presence_update', (data) => {
      setOnlineUsers(data || {});
    });

    socket.on('receive_message', (data) => {
      const current = selectedUserRef.current;
      // if message belongs to currently open conversation, add/replace appropriately
      if (current && (data.sender === current.username || data.receiver === current.username)) {
        // if sender is me and we previously added a local message placeholder, replace it with server message
        if (data.sender === username) {
          setMessages(prev => {
            if (prev.length > 0) {
              const last = prev[prev.length - 1];
              if (last._local && last.message === data.message) {
                return [...prev.slice(0, prev.length - 1), data];
              }
            }
            return [...prev, data];
          });
        } else {
          setMessages(prev => [...prev, data]);
        }
        setTimeout(() => messagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 50);
      } else {
        // message for another conversation: increment unread for sender (if receiver is me)
        if (data.receiver === username) {
          setContacts(prev => prev.map(c => {
            if (c.username === data.sender) {
              return { ...c, unread: (c.unread || 0) + 1, last_message: data.message, last_at: data.timestamp };
            }
            return c;
          }));
        }
      }

      // also update contact preview ordering (bring conversation to top)
      setContacts(prev => {
        const found = prev.find(c => c.username === data.sender || c.username === data.receiver);
        if (found) {
          const updated = { ...found, last_message: data.message, last_at: data.timestamp };
          return [updated, ...prev.filter(c => c.username !== found.username)];
        }
        return prev;
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Load messages when selecting a user
  const handleSelectUser = async (user) => {
    setSelectedUser(user);
    selectedUserRef.current = user;
    const sender = getCurrentUser();
    try {
      const res = await fetch(`${API_BASE}/chat/messages?sender=${encodeURIComponent(sender)}&receiver=${encodeURIComponent(user.username || user.email || user.username)}`);
      const data = await res.json();
      setMessages(data || []);
      // mark messages as read on server and locally
      fetch(`${API_BASE}/chat/messages/mark_read`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user: sender, partner: user.username }),
        credentials: 'include'
      }).catch(() => {});
      setContacts(prev => prev.map(c => c.username === user.username ? { ...c, unread: 0 } : c));
      setTimeout(() => messagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 100);
    } catch (e) {
      setMessages([]);
    }
  };

  // auto-select the first contact when contacts load
  useEffect(() => {
    if (!selectedUser && contacts.length > 0) {
      handleSelectUser(contacts[0]);
    }
  }, [contacts]);

  const handleInputChange = (val) => {
    setInputValue(val);
    if (!selectedUser) return;
    try {
      const payload = { sender: getCurrentUser(), receiver: selectedUser.username };
      socketRef.current?.emit('typing', payload);
      // we do not need to manage turning it off here — server auto-expires after timeout
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        // optional: can inform server typing stopped, but server auto clears
        socketRef.current?.emit('typing', { sender: getCurrentUser(), receiver: selectedUser.username });
      }, 1200);
    } catch (e) {}
  };

  const sendMessage = () => {
    if (!inputValue.trim() || !selectedUser) return;
    const sender = getCurrentUser();
    const receiver = selectedUser.username || selectedUser.email || selectedUser.username;
    const payload = { sender, receiver, message: inputValue };
    // show locally (temporary placeholder)
    const outgoing = { ...payload, timestamp: new Date().toISOString(), _local: true, localId: Date.now() };
    setMessages(prev => [...prev, outgoing]);
    // update contact preview & ordering
    setContacts(prev => {
      const found = prev.find(c => c.username === receiver);
      if (found) {
        const updated = { ...found, last_message: outgoing.message, last_at: outgoing.timestamp };
        return [updated, ...prev.filter(c => c.username !== found.username)];
      }
      return prev;
    });

    socketRef.current.emit('send_message', payload);
    setInputValue('');
    setTimeout(() => messagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }), 50);
  };

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <div style={{ padding: '20px', fontWeight: 'bold', borderBottom: '1px solid #eee' }}>Messages</div>
        <div style={{ padding: '12px' }}>
          <input placeholder="Search conversations..." style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #e6edf1' }} />
        </div>
        {contacts.map(user => (
          <div 
            key={user.username || user.email || user._id}
            onClick={() => handleSelectUser(user)}
            style={{ 
              padding: '15px', 
              cursor: 'pointer', 
              background: selectedUser?.username === user.username ? '#f0fff4' : 'white',
              borderBottom: '1px solid #f1f1f1',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <div className="avatar" style={{ width: '40px', height: '40px', fontSize: '14px' }}>{(user.username || user.email || 'U')[0].toUpperCase()}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '16px', fontWeight: '600' }}>{user.username || (user.email && user.email.split('@')[0]) || 'User'}</div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <div style={{ fontSize: '12px', color: '#00ca72', background: onlineUsers[user.username] ? '#d1fae5' : 'transparent', padding: '3px 8px', borderRadius: '12px' }}>{onlineUsers[user.username] ? 'Online' : ''}</div>
                  {user.unread ? <div style={{ background: '#f87171', color: 'white', padding: '2px 8px', borderRadius: '999px', fontSize: '12px' }}>{user.unread}</div> : null}
                </div>
              </div>
              <small style={{ color: 'gray' }}>{user.last_message}</small>
            </div>
          </div>
        ))}
      </div>

      <div className="chat-main">
        {!selectedUser ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'gray' }}>
            Select a contact to start chatting
          </div>
        ) : (
          <>
            <div style={{ padding: '15px', borderBottom: '1px solid #eee', background: 'white', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '800' }}>{selectedUser.username || (selectedUser.email && selectedUser.email.split('@')[0]) || 'User'}</div>
                <small style={{ color: onlineUsers[selectedUser.username] ? '#00ca72' : 'gray' }}>{typingMap[selectedUser.username] ? 'typing...' : (onlineUsers[selectedUser.username] ? 'Online' : 'Offline')}</small>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>📞</button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>📹</button>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer' }}>⋯</button>
              </div>
            </div>
            
            <div className="chat-messages" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto' }}>
              <div ref={messagesRef} />
              {messages.map((msg, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: msg.sender === getCurrentUser() ? 'flex-end' : 'flex-start' }}>
                  <div style={{ maxWidth: '70%', background: msg.sender === getCurrentUser() ? 'linear-gradient(90deg,#00ca72,#059669)' : '#f1f5f9', color: msg.sender === getCurrentUser() ? 'white' : '#0f172a', padding: '14px 18px', borderRadius: '12px' }}>
                    <div style={{ fontSize: '14px' }}>{msg.message || msg.text}</div>
                    <div style={{ fontSize: '11px', marginTop: '8px', textAlign: 'right', opacity: 0.8 }}>{msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="chat-input" style={{ padding: '12px', display: 'flex', gap: '10px', alignItems: 'center' }}>
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="Type a message..."
                style={{ flex: 1, padding: '12px 16px', borderRadius: '24px', border: '1px solid #e6edf1' }}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              />
              <button 
                onClick={sendMessage}
                style={{ background: '#00ca72', color: 'white', border: 'none', padding: '12px 16px', borderRadius: '20px', cursor: 'pointer' }}
              >
                ➤
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ChatInterface;