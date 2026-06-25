import React, { useState, useRef } from 'react';
import { API_BASE } from '../utils/api';

const AuthModal = ({ type, onClose, onLoginSuccess }) => {
  const [activeTab, setActiveTab] = useState(type); // 'login' or 'register'
  const [step, setStep] = useState(1); // 1: Form, 2: OTP, 3: Forgot Pass Email, 4: New Password
  const [role, setRole] = useState('Student');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const otpInputs = useRef([]);

  const handleOtpChange = (value, index) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);
    if (value && index < 5) otpInputs.current[index + 1].focus();
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1].focus();
    }
  };

  // --- BACKEND INTEGRATION: LOGIN & REGISTER ---
  const handleInitialSubmit = async (e) => {
    e.preventDefault();
    try {
      if (activeTab === 'register') {
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: fullName, email, password, role })
        });
        const data = await res.json();
        if (res.ok) setStep(2); // Go to OTP
        else alert(data.error || 'Registration failed');

      } else {
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        if (res.ok) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("role", data.role);
          onLoginSuccess(data.role);
        } else {
          alert(data.error || 'Invalid credentials');
        }
      }
    } catch (err) {
      console.error('Auth request failed', err);
      alert('Network error: could not reach the backend. Is the server running?');
    }
  };

  // --- BACKEND INTEGRATION: FORGOT PASSWORD ---
  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/api/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (res.ok) setStep(2);
      else alert('User not found');
    } catch (err) {
      console.error('Forgot password request failed', err);
      alert('Network error: could not reach the backend.');
    }
  };

  // --- BACKEND INTEGRATION: VERIFY OTP ---
  const handleVerifyOtp = async () => {
  const finalOtp = otp.join("");
  // Determine correct endpoint based on the flow
  const endpoint = activeTab === 'register' ? 'verify_otp' : 'verify-otp-reset'; 

  const res = await fetch(`${API_BASE}/api/auth/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, otp_code: finalOtp }),
    credentials: 'include'
  });

  if (res.ok) {
    if (step === 2 && activeTab === 'login') {
      setStep(4); // Move to New Password screen
    } else {
      onLoginSuccess(role);
    }
  } else {
    const data = await res.json();
    alert(data.error || "Invalid or expired OTP");
  }
};
  // --- BACKEND INTEGRATION: RESET PASSWORD ---
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) return alert("Passwords do not match");

    const res = await fetch(`${API_BASE}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp: otp.join(""), new_password: newPassword }),
      credentials: 'include'
    });

    if (res.ok) {
      alert("Password updated! Please login.");
      setStep(1);
      setActiveTab('login');
    } else {
      alert("Failed to update password");
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="auth-card" onClick={(e) => e.stopPropagation()}>
        <span className="close-modal-btn" onClick={onClose}>&times;</span>
        
        <div className="auth-logo-section">
          <img src="/logo.png" alt="Logo" className="auth-logo-img" />
          <h2 className="auth-brand-name">ImpactLink <span>AI</span></h2>
        </div>

        {step === 1 && (
          <div className="animate-slide-up">
            <h3 className="auth-heading">{activeTab === 'login' ? 'Welcome Back' : 'Create Account'}</h3>
            <div className="auth-tabs-container">
              <button className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`} onClick={() => setActiveTab('login')}>Login</button>
              <button className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`} onClick={() => setActiveTab('register')}>Register</button>
            </div>
            <form onSubmit={handleInitialSubmit}>
              {activeTab === 'register' && (
                <div className="auth-input-group">
                  <label>Full Name</label>
                  <input type="text" value={fullName} onChange={(e)=>setFullName(e.target.value)} placeholder="Your Name" required />
                </div>
              )}
              <div className="auth-input-group">
                <label>Email Address</label>
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="name@email.com" required />
              </div>
              <div className="auth-input-group">
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <label>Password</label>
                  {activeTab === 'login' && <span className="forgot-password-link" onClick={() => setStep(3)}>Forgot Password?</span>}
                </div>
                <div className="password-wrapper" style={{ position: 'relative' }}>
                  <input type={showPassword ? "text" : "password"} value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" required className="password-input" style={{ width: '100%', paddingRight: '45px' }} />
                  <button type="button" className="password-toggle-btn" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none' }}>
                    {showPassword ? "👁️" : "👁️‍🗨️"}
                  </button>
                </div>
              </div>
              <div className="auth-input-group">
                <label>Role</label>
                <div className="role-selector">
                  {['Student', 'Admin', 'Mentor'].map((r) => (
                    <button type="button" key={r} className={`role-option ${role === r ? 'selected' : ''}`} onClick={() => setRole(r)}>{r}</button>
                  ))}
                </div>
              </div>
              <button type="submit" className="auth-primary-btn">{activeTab === 'login' ? 'Sign In' : 'Send Verification Code'}</button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="animate-slide-up">
            <h3 className="auth-heading">Verify Identity</h3>
            <p className="auth-subtext">Sent code to {email}</p>
            <div className="otp-input-container">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength="1"
                  value={digit}
                  ref={(el) => (otpInputs.current[idx] = el)}
                  onChange={(e) => handleOtpChange(e.target.value, idx)}
                  onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                  className="otp-field"
                />
              ))}
            </div>
            <button className="auth-primary-btn" onClick={handleVerifyOtp}>Verify Code</button>
            <p className="auth-footer-text">Didn't receive a code? <span onClick={() => setStep(1)} className="resend-link">Resend</span></p>
          </div>
        )}

        {step === 3 && (
          <div className="animate-slide-up">
            <h3 className="auth-heading">Reset Password</h3>
            <form onSubmit={handleForgotSubmit}>
              <div className="auth-input-group">
                <label>Email Address</label>
                <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="name@email.com" required />
              </div>
              <button type="submit" className="auth-primary-btn">Send Recovery Code</button>
              <p className="auth-footer-text">Remember your password? <span onClick={() => setStep(1)} className="resend-link">Back to Login</span></p>
            </form>
          </div>
        )}

        {step === 4 && (
          <div className="animate-slide-up">
            <h3 className="auth-heading">New Password</h3>
            <form onSubmit={handleUpdatePassword}>
              <div className="auth-input-group">
                <label>New Password</label>
                <input type="password" value={newPassword} onChange={(e)=>setNewPassword(e.target.value)} placeholder="••••••••" required className="password-input" />
              </div>
              <div className="auth-input-group">
                <label>Confirm New Password</label>
                <input type="password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} placeholder="••••••••" required className="password-input" />
              </div>
              <button type="submit" className="auth-primary-btn">Update Password</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthModal;