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

  // 1. Unified Fetch Function
  const fetchMarketplace = async () => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({
        category: selectedCategory,
        type: selectedType,
        search: searchQuery
      });
      
      const response = await fetch(`${API_BASE}/api/exchanges?${queryParams}`, {
        credentials: 'include'
      });
      const data = await response.json();
      setItems(data || []);
    } catch (error) {
      console.error("Error fetching marketplace:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Fetch data when filters change
 

useEffect(() => {
  const fetchExchanges = async () => {
    setIsLoading(true);
    try {
      // Build the query string based on selected filters
      const queryParams = new URLSearchParams({
        category: selectedCategory,
        type: selectedType
      });

      const response = await fetch(`${API_BASE}/api/exchanges?${queryParams}`, {
        credentials: 'include'
      });
      const data = await response.json();
      
      setItems(data); // Set the real data from DB
    } catch (error) {
      console.error("Error fetching exchanges:", error);
    } finally {
      setIsLoading(false);
    }
  };

  fetchExchanges();
}, [selectedCategory, selectedType]);
  // Handle Search on Enter or button click
  const handleSearch = (e) => {
    if (e.key === 'Enter') fetchMarketplace();
  };

  // 3. Contact Seller function
  const handleContact = async (itemId) => {
    try {
      const response = await fetch(`${API_BASE}/api/exchanges/contact/${itemId}`, {
        method: 'POST',
        credentials: 'include'
      });
      const data = await response.json();
      alert(data.message);
    } catch (error) {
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
          ) : items.map(item => (
            <div key={item._id} className="item-card">
              {/* ... Image & Badges logic ... */}
              <div className="item-content">
                <h3 className="item-title">{item.title}</h3>
                <div className="item-pricing">
                    <span className="price">₹{item.price}{item.monthlyPrice && <small>/month</small>}</span>
                </div>
                <button 
                    className="action-btn primary-btn"
                    onClick={() => handleContact(item._id)}
                >
                  📞 Contact Seller
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExchangesPage;