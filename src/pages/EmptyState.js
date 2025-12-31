import React from 'react';
import { useNavigate } from 'react-router-dom';
import './EmptyState.css';

const EmptyState = () => {
  const navigate = useNavigate();

  return (
    <div className="empty-state-page">
      <header className="empty-state-header">
        <button className="empty-state-back-button" onClick={() => navigate(-1)}>
          ←
        </button>
        <h1 className="empty-state-header-title">Search Results</h1>
        <div style={{ width: '40px' }}></div>
      </header>

      <div className="empty-state-content">
        <div className="empty-state-icon-circle">
          <div className="empty-state-icon">🔍</div>
        </div>
        
        <h2 className="empty-state-title">No Workers Available Nearby</h2>
        <p className="empty-state-description">
          We couldn't find any workers in your area at the moment. Try selecting a different category or expanding your search radius.
        </p>

        <div className="empty-state-actions">
          <button 
            className="btn-empty-primary"
            onClick={() => navigate('/providers')}
          >
            Select Another Category
          </button>
          <button 
            className="btn-empty-secondary"
            onClick={() => navigate('/enable-location')}
          >
            Expand Search Area
          </button>
        </div>

        <div className="popular-categories-section">
          <h3 className="popular-categories-title">Try These Popular Categories</h3>
          <div className="popular-categories-list">
            <button 
              className="popular-category-item"
              onClick={() => navigate('/providers?category=plumbing')}
            >
              <span className="category-icon">🔧</span>
              <span className="category-text">Plumbing Services</span>
              <span className="category-arrow">→</span>
            </button>
            <button 
              className="popular-category-item"
              onClick={() => navigate('/providers?category=electrical')}
            >
              <span className="category-icon">⚡</span>
              <span className="category-text">Electrical Services</span>
              <span className="category-arrow">→</span>
            </button>
            <button 
              className="popular-category-item"
              onClick={() => navigate('/providers?category=cleaning')}
            >
              <span className="category-icon">🧹</span>
              <span className="category-text">Cleaning Services</span>
              <span className="category-arrow">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;



