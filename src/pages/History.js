import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './History.css';
import BottomNav from '../components/BottomNav';

const History = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  // Mock history data - replace with actual API call
  const historyData = [
    {
      id: 1,
      name: 'Ahmed Hassan',
      category: 'Plumber',
      contactType: 'call',
      date: 'Dec 15, 2024',
      time: '10:30 AM'
    },
    {
      id: 2,
      name: 'Mohamed Ali',
      category: 'Electrician',
      contactType: 'whatsapp',
      date: 'Dec 14, 2024',
      time: '3:15 PM'
    },
    {
      id: 3,
      name: 'Khaled Ibrahim',
      category: 'Carpenter',
      contactType: 'call',
      date: 'Dec 13, 2024',
      time: '9:00 AM'
    },
    {
      id: 4,
      name: 'Omar Farouk',
      category: 'Painter',
      contactType: 'whatsapp',
      date: 'Dec 12, 2024',
      time: '2:45 PM'
    }
  ];

  const filteredHistory = filter === 'all' 
    ? historyData 
    : historyData.filter(item => item.contactType === filter);

  return (
    <div className="history-page">
      <header className="history-header">
        <button className="history-back-button" onClick={() => navigate(-1)}>
          ←
        </button>
        <h1 className="history-header-title">Contact History</h1>
        <button className="history-filter-icon">🔍</button>
      </header>

      <div className="history-content">
        <div className="history-search-container">
          <span className="history-search-icon">🔍</span>
          <input 
            className="history-search-input" 
            placeholder="Search workers..." 
            type="search"
          />
        </div>

        <div className="history-list">
          {filteredHistory.map((item) => (
            <div key={item.id} className="history-item">
              <div className="history-avatar">
                {item.name.charAt(0)}
              </div>
              <div className="history-info">
                <div className="history-name-row">
                  <h3 className="history-name">{item.name}</h3>
                  <span className={`history-contact-badge ${item.contactType}`}>
                    {item.contactType === 'call' ? 'CALL' : 'WHATSAPP'}
                  </span>
                </div>
                <p className="history-category">{item.category}</p>
                <p className="history-date">
                  Contacted on {item.date} at {item.time}
                </p>
                <div className="history-actions">
                  <button className="history-action-link">Call Again</button>
                  <span className="history-action-separator">•</span>
                  <button className="history-action-link">Message</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="history-filter-bar">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={`filter-btn ${filter === 'call' ? 'active' : ''}`}
          onClick={() => setFilter('call')}
        >
          Call
        </button>
        <button 
          className={`filter-btn ${filter === 'whatsapp' ? 'active' : ''}`}
          onClick={() => setFilter('whatsapp')}
        >
          WhatsApp
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default History;



