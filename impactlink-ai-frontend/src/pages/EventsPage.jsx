import React, { useState, useEffect } from 'react';
import { timeAgo, formatFullDate } from '../utils/time';
import { API_BASE } from '../utils/api';

const EventsPage = ({ userData }) => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('upcoming');
  const [isLoading, setIsLoading] = useState(true);

  // Mock events data
  const mockEvents = [
    {
      _id: '1',
      title: 'Ocean Cleanup Drive',
      description: 'Join us for a community beach cleanup event. We will work together to reduce plastic pollution.',
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      time: '09:00 AM',
      location: 'Marine Beach, Mumbai',
      organizer: 'EcoWave Initiative',
      attendees: 145,
      image: 'https://images.unsplash.com/photo-1559995032-fec8aa0e4a7d?w=400&h=300&fit=crop',
      category: 'Environmental',
    },
    {
      _id: '2',
      title: 'Sustainable Lifestyle Workshop',
      description: 'Learn practical tips for reducing your carbon footprint. Expert speakers will share insights on sustainable living.',
      date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      time: '02:00 PM',
      location: 'Innovation Hub, Bangalore',
      organizer: 'Green Future Coalition',
      attendees: 82,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop',
      category: 'Workshop',
    },
    {
      _id: '3',
      title: 'Community Gardening Meetup',
      description: 'Monthly gardening session to learn about organic farming and composting techniques.',
      date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      time: '06:00 PM',
      location: 'Urban Garden, Delhi',
      organizer: 'Green Thumb Society',
      attendees: 34,
      image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=400&h=300&fit=crop',
      category: 'Community',
    },
    {
      _id: '4',
      title: 'Tech for Change Hackathon',
      description: 'Build innovative solutions for sustainability challenges. Prize pool worth ₹50,000.',
      date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      time: '10:00 AM',
      location: 'Tech Park, Hyderabad',
      organizer: 'Code for Earth',
      attendees: 203,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
      category: 'Hackathon',
    },
  ];

  // Load events
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setEvents(mockEvents);
      setIsLoading(false);
    }, 500);
  }, []);

  // Filter events
  useEffect(() => {
    let filtered = events;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(e =>
        e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status
    const now = new Date();
    if (selectedFilter === 'upcoming') {
      filtered = filtered.filter(e => new Date(e.date) > now);
    } else if (selectedFilter === 'past') {
      filtered = filtered.filter(e => new Date(e.date) <= now);
    }

    // Sort by date
    filtered.sort((a, b) => new Date(a.date) - new Date(b.date));

    setFilteredEvents(filtered);
  }, [events, searchQuery, selectedFilter]);

  const formatEventDate = (dateStr) => {
    const date = new Date(dateStr);
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <div className="page-container events-page">
      <div className="events-header">
        <h1>📅 Eco Events</h1>
        <p>Discover and join community events about sustainability and environmental action</p>

        <div className="events-search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-btn" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>
      </div>

      <div className="events-filters">
        <button
          className={`filter-btn ${selectedFilter === 'upcoming' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('upcoming')}
        >
          📅 Upcoming
        </button>
        <button
          className={`filter-btn ${selectedFilter === 'past' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('past')}
        >
          ✓ Past
        </button>
        <button
          className={`filter-btn ${selectedFilter === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('all')}
        >
          📚 All Events
        </button>
      </div>

      <div className="events-list">
        {isLoading ? (
          <div className="loading-message">Loading events...</div>
        ) : filteredEvents.length === 0 ? (
          <div className="empty-state">
            <p>🎉 No events found. Check back soon!</p>
          </div>
        ) : (
          filteredEvents.map(event => (
            <div key={event._id} className="event-card">
              <div className="event-image-wrapper">
                <img src={event.image} alt={event.title} className="event-image" />
                <div className="event-date-badge">
                  <div className="date-box">
                    <div className="date-day">{new Date(event.date).getDate()}</div>
                    <div className="date-month">{new Date(event.date).toLocaleString('en-US', { month: 'short' })}</div>
                  </div>
                </div>
              </div>

              <div className="event-content">
                <div className="event-header-section">
                  <span className="event-category">{event.category}</span>
                  <span className="event-type-badge">Event</span>
                </div>

                <h3 className="event-title">{event.title}</h3>
                <p className="event-description">{event.description}</p>

                <div className="event-details">
                  <div className="detail-item">
                    <span className="detail-icon">🕐</span>
                    <div>
                      <p className="detail-label">Time</p>
                      <p className="detail-value">{event.time}</p>
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="detail-icon">📍</span>
                    <div>
                      <p className="detail-label">Location</p>
                      <p className="detail-value">{event.location}</p>
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="detail-icon">👤</span>
                    <div>
                      <p className="detail-label">Organizer</p>
                      <p className="detail-value">{event.organizer}</p>
                    </div>
                  </div>
                </div>

                <div className="event-footer">
                  <span className="attendees">
                    👥 {event.attendees} attending
                  </span>
                  <div className="event-actions">
                    <button className="action-btn secondary-btn">
                      📤 Share
                    </button>
                    <button className="action-btn primary-btn">
                      ✓ Interested
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EventsPage;
