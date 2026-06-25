import React, { useState, useEffect } from 'react';
import { timeAgo, formatFullDate } from '../utils/time';
import { API_BASE } from '../utils/api';

const ProjectsPage = ({ userData }) => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [animatingLike, setAnimatingLike] = useState(null);

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(`${API_BASE}/api/posts?type=project`, { 
          credentials: 'include' 
        });
        const data = await response.json();
        setProjects(data || []);
      } catch (error) {
        console.error("Error fetching projects:", error);
        setProjects([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  // Filter projects based on search and category
  useEffect(() => {
    let filtered = projects;

    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.title?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    setFilteredProjects(filtered);
  }, [projects, searchQuery, selectedCategory]);

  const handleLike = async (projectId) => {
    // Optimistic Update
    setProjects(prev => prev.map(p => p._id === projectId ? { ...p, likes: (p.likes || 0) + 1 } : p));
    setAnimatingLike(projectId);
    setTimeout(() => setAnimatingLike(null), 500);

    try {
      // NOTE: Added /project prefix to match app.py registration
      const response = await fetch(`${API_BASE}/project/api/posts/${projectId}/like`, {
        method: 'POST',
        credentials: 'include'
      });
      
      if (!response.ok) {
        // Rollback if server fails
        setProjects(prev => prev.map(p => p._id === projectId ? { ...p, likes: Math.max((p.likes || 1) - 1, 0) } : p));
      }
    } catch (error) {
      console.error("Like error", error);
    }
  };

  const categories = ['all', 'environmental', 'community', 'technology', 'education'];

  return (
    <div className="page-container projects-page">
      <div className="page-header">
        <h1>🌿 Eco Projects</h1>
        <p>Explore and join community-driven sustainability projects</p>
      </div>

      <div className="projects-controls">
        <div className="projects-search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-btn" onClick={() => setSearchQuery('')}>✕</button>
          )}
        </div>

        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat === 'all' ? 'All Projects' : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {isLoading ? (
          <div className="loading-message">Loading projects...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p>📭 No projects found. Start one today!</p>
          </div>
        ) : (
          filteredProjects.map((project) => {
            const rawAuthor = project.author_name || project.user || project.user_name || project.author || 'User';
            const getDisplayName = (raw) => {
              if (!raw) return 'User';
              if (raw.includes('@')) return raw.split('@')[0];
              return raw;
            };
            const author = getDisplayName(rawAuthor);

            return (
              <div key={project._id} className="project-card">
                {project.image && (
                  <div className="project-image-wrapper">
                    <img
                      src={`${API_BASE}/static/uploads/${project.image}`}
                      alt="Project"
                      className="project-image"
                    />
                  </div>
                )}

                <div className="project-content">
                  <div className="project-header-section">
                    <div className="author-info">
                      <div className="avatar">{author[0].toUpperCase()}</div>
                      <div>
                        <h4>{author}</h4>
                        <small title={project.created_at ? formatFullDate(project.created_at) : ''}>
                          {project.created_at ? timeAgo(project.created_at) : 'Recent'}
                        </small>
                      </div>
                    </div>
                    <span className="badge project">{project.category || 'Project'}</span>
                  </div>

                  <p className="project-description">{project.content}</p>

                  <div className="project-meta">
                    <span className="meta-item">👥 {project.members || 0} members</span>
                    <span className="meta-item">📍 {project.location || 'Online'}</span>
                  </div>

                  <div className="project-actions">
                    <button
                      className={`action-btn like-btn ${animatingLike === project._id ? 'pulse' : ''}`}
                      onClick={() => handleLike(project._id)}
                    >
                      <span className="heart">❤️</span> <span>{project.likes || 0}</span>
                    </button>
                    <button className="action-btn share-btn">
                      📤 Share
                    </button>
                    <button className="action-btn join-btn">
                      ➕ Join
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;
