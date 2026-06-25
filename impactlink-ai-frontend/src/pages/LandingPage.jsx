import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import AuthModal from '../components/AuthModal';

const LandingPage = ({ onLogin }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 1. Create a reference for the section you want to scroll to
  const learnMoreRef = useRef(null);

  // 2. Function to handle the smooth scroll
  const handleLearnMore = () => {
    learnMoreRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-wrapper">
      {/* Navbar with Logo */}
      <nav className="navbar" style={{ background: 'transparent' }}>
        <div className="logo">
          <img src="/logo.png" alt="ImpactLink Logo" className="logo-img" />
          <span>ImpactLink <small style={{ color: '#3b82f6' }}>AI</small></span>
        </div>
        <div className="nav-links" style={{ alignItems: 'center' }}>
          <Link to="/admin" style={{ color: '#334155', fontWeight: 600, marginRight: '16px', textDecoration: 'none' }}>
            Admin
          </Link>
          <button className="btn-cyan" onClick={() => setIsModalOpen(true)}>Login</button>
          <button className="btn-get-started" style={{ padding: '10px 25px' }} onClick={() => setIsModalOpen(true)}>Get Started</button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-container">
        <div className="hero-text-side">
          <h1>ImpactLink AI</h1>
          <p>
            Connecting students, ideas, and eco-friendly exchanges 
            through intelligent technology. Join the green revolution today.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <button className="btn-get-started" onClick={() => setIsModalOpen(true)}>
              Get Started →
            </button>
            {/* 3. Attach the scroll function to the Learn More button */}
            <button 
              className="btn-outline" 
              style={{ border: '2px solid #3b82f6', color: '#3b82f6', cursor: 'pointer' }}
              onClick={handleLearnMore}
            >
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-image-side">
          <img src="/hero.PNG" alt="Eco Collaboration" />
        </div>
      </header>

      {/* 4. Target Section for "Learn More" */}
      <section ref={learnMoreRef} className="learn-more-content">
        <div className="section-header" style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '36px', color: '#0f172a' }}>Our Core Features</h2>
          <p style={{ color: '#64748b' }}>Discover how we empower eco-innovation.</p>
        </div>

        {/* Feature Cards Section */}
        <div className="features-grid">
          <FeatureCard 
            icon="🔁" 
            title="Eco Exchanges" 
            color="#f59e0b" 
            description="A dedicated marketplace for students to trade, donate, or rent sustainable goods and electronics."
          />
          <FeatureCard 
            icon="🤖" 
            title="AI Mentor" 
            color="#a855f7" 
            description="Get 24/7 AI-driven feedback on your project sustainability and eco-impact metrics."
          />
          <FeatureCard 
            icon="👥" 
            title="Community" 
            color="#3b82f6" 
            description="Collaborate with like-minded students across the globe on verified green projects."
          />
          <FeatureCard 
            icon="🏆" 
            title="Leaderboard" 
            color="#f97316" 
            description="Earn eco-points for every exchange and project completion to top the campus rankings."
          />
        </div>
      </section>

      {isModalOpen && (
        <AuthModal 
          type="login" 
          onClose={() => setIsModalOpen(false)} 
          onLoginSuccess={onLogin}
        />
      )}
    </div>
  );
};

// Helper Component for Feature Cards
const FeatureCard = ({ icon, title, color, description }) => (
  <div className="feature-card">
    <div className="feature-icon" style={{ 
      background: `${color}15`, 
      padding: '15px', 
      borderRadius: '15px',
      color: color 
    }}>
      {icon}
    </div>
    <h3 style={{ margin: '10px 0 5px' }}>{title}</h3>
    <p style={{ fontSize: '14px', color: '#64748b' }}>{description}</p>
  </div>
);

export default LandingPage;