import React, { useState, useEffect } from 'react';
import { API_BASE } from '../utils/api';

const LeaderboardPage = ({ userData }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [filter, setFilter] = useState('monthly');
  const [isLoading, setIsLoading] = useState(true);

  const mockLeaderboard = [
    { _id: '1', username: 'EcoDev', eco_points: 2450, rank: 1, avatar: '👨‍💻', badge: '🌟' },
    { _id: '2', username: 'GreenHero', eco_points: 2100, rank: 2, avatar: '🌍', badge: '🏆' },
    { _id: '3', username: 'Sustain99', eco_points: 1890, rank: 3, avatar: '♻️', badge: '🥉' },
    { _id: '4', username: 'EarthGuard', eco_points: 1750, rank: 4, avatar: '🛡️', badge: '' },
    { _id: '5', username: 'ClimateChamp', eco_points: 1620, rank: 5, avatar: '🌱', badge: '' },
    { _id: '6', username: 'SolarSpartan', eco_points: 1540, rank: 6, avatar: '☀️', badge: '' },
    { _id: '7', username: 'OceanProtector', eco_points: 1420, rank: 7, avatar: '🌊', badge: '' },
    { _id: '8', username: 'TreeTalker', eco_points: 1300, rank: 8, avatar: '🌳', badge: '' },
    { _id: '9', username: 'ZeroWaste', eco_points: 1190, rank: 9, avatar: '♻️', badge: '' },
    { _id: '10', username: 'CarbonCutter', eco_points: 1050, rank: 10, avatar: '⚡', badge: '' },
  ];

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${API_BASE}/api/leaderboard?period=${filter}`, {
          credentials: 'include'
        });
        const data = await response.json();
        setLeaderboard(data.leaderboard || mockLeaderboard);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
        setLeaderboard(mockLeaderboard);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeaderboard();
  }, [filter]);

  const getRankColor = (rank) => {
    if (rank === 1) return '#ffd700';
    if (rank === 2) return '#c0c0c0';
    if (rank === 3) return '#cd7f32';
    return '#64748b';
  };

  const isCurrentUser = (username) => username === userData?.name;

  return (
    <div className="page-container leaderboard-page">
      <div className="leaderboard-header">
        <h1>🏆 Eco-Champions Leaderboard</h1>
        <p>Top contributors to sustainable impact</p>

        <div className="leaderboard-filters">
          <button 
            className={`filter-btn ${filter === 'weekly' ? 'active' : ''}`}
            onClick={() => setFilter('weekly')}
          >
            📅 This Week
          </button>
          <button 
            className={`filter-btn ${filter === 'monthly' ? 'active' : ''}`}
            onClick={() => setFilter('monthly')}
          >
            📆 This Month
          </button>
          <button 
            className={`filter-btn ${filter === 'alltime' ? 'active' : ''}`}
            onClick={() => setFilter('alltime')}
          >
            🌟 All Time
          </button>
        </div>
      </div>

      <div className="leaderboard-container">
        {isLoading ? (
          <div className="loading-message">Loading leaderboard...</div>
        ) : (
          <div className="leaderboard-list">
            {leaderboard.map((entry) => (
              <div 
                key={entry._id} 
                className={`leaderboard-entry ${isCurrentUser(entry.username) ? 'current-user' : ''}`}
                style={{ borderLeftColor: getRankColor(entry.rank) }}
              >
                <div className="rank-badge" style={{ backgroundColor: getRankColor(entry.rank) }}>
                  {entry.rank <= 3 ? (
                    <span className="rank-medal">
                      {entry.rank === 1 ? '🥇' : entry.rank === 2 ? '🥈' : '🥉'}
                    </span>
                  ) : (
                    <span className="rank-number">{entry.rank}</span>
                  )}
                </div>

                <div className="user-info">
                  <div className="user-avatar">{entry.avatar}</div>
                  <div className="user-details">
                    <h3 className="username">
                      {entry.username}
                      {entry.badge && <span className="badge">{entry.badge}</span>}
                      {isCurrentUser(entry.username) && <span className="you-badge">YOU</span>}
                    </h3>
                    <p className="rank-position">Rank #{entry.rank}</p>
                  </div>
                </div>

                <div className="eco-points">
                  <p className="points-value">{entry.eco_points.toLocaleString()}</p>
                  <p className="points-label">Eco Points</p>
                </div>

                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${(entry.eco_points / 2500) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="leaderboard-stats">
        <h2>📊 How Eco Points Work</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">✓</span>
            <h4>Create Projects</h4>
            <p>+100 points per project</p>
          </div>
          <div className="stat-card">
            <span className="stat-icon">💬</span>
            <h4>Comments & Engagement</h4>
            <p>+10 points per comment</p>
          </div>
          <div className="stat-card">
            <span className="stat-icon">♻️</span>
            <h4>Exchange Items</h4>
            <p>+50 points per exchange</p>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📅</span>
            <h4>Attend Events</h4>
            <p>+25 points per event</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
