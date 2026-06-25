import React, { useState, useEffect } from 'react';
import { API_BASE } from '../utils/api';

const ExchangesPage = ({ userData }) => {
  const [items, setItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['All', 'Books', 'Electronics', 'Lab Equipment', 'Notes', 'Stationery'];
  const transactionTypes = ['All', 'Sell', 'Rent'];

  const fetchExchanges = async () => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({
        category: selectedCategory !== 'All' ? selectedCategory : '',
        type: selectedType !== 'All' ? selectedType : '',
        search: searchQuery
      });

      const response = await fetch(`${API_BASE}/api/exchanges?${queryParams}`, {
        credentials: 'include'
      });
      const data = await response.json();
      setItems(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching exchanges:", error);
      setItems([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExchanges();
  }, [selectedCategory, selectedType]);

  const handleSearch = (e) => {
    if (e.key === 'Enter') fetchExchanges();
  };

  const handleContact = async (itemId) => {
    try {
      const response = await fetch(`${API_BASE}/api/exchanges/contact/${itemId}`, {
        method: 'POST',
        credentials: 'include'
      });
      const data = await response.json();
      alert(data.message || 'Contact request sent!');
    } catch (error) {
      console.error('Error contacting seller:', error);
      alert("Failed to send inquiry.");
    }
  };

  return (
    <div className="page-container exchanges-page">
      <div className="exchanges-header">
        <h1>🏪 Academic Marketplace</h1>
        <div className="exchanges-search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
          />
        </div>
      </div>

      <div className="exchanges-filters">
        <div className="filter-section">
          <h4>Category</h4>
          <div className="filter-chips">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-section">
          <h4>Transaction Type</h4>
          <div className="filter-chips">
            {transactionTypes.map(type => (
              <button
                key={type}
                className={`filter-chip ${selectedType === type ? 'active' : ''}`}
                onClick={() => setSelectedType(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="exchanges-results">
        <div className="items-grid">
          {isLoading ? (
            <div className="loading-message">Updating Marketplace...</div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <p>📦 No items found. Try adjusting your filters or search.</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item._id} className="item-card">
                <div className="item-content">
                  <h3 className="item-title">{item.title}</h3>
                  {item.description && <p className="item-description">{item.description}</p>}
                  <div className="item-pricing">
                    <span className="price">₹{item.price || 'N/A'}{item.monthlyPrice && <small> /month</small>}</span>
                    {item.type && <span className="item-type">{item.type}</span>}
                  </div>
                  <button 
                    className="action-btn primary-btn"
                    onClick={() => handleContact(item._id)}
                  >
                    📞 Contact Seller
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ExchangesPage;
