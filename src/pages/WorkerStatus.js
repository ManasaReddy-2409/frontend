import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './WorkerStatus.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

const WorkerStatus = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [provider, setProvider] = useState(null);
  const [availability, setAvailability] = useState('available');
  const [stats, setStats] = useState({
    todayJobs: 0,
    rating: 0,
    activeTime: 0
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(userData);
    
    // Fetch provider data
    fetchProviderData();
  }, []);

  const fetchProviderData = async () => {
    try {
      const token = localStorage.getItem('token');
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      
      // Fetch provider by user ID
      const response = await axios.get(`${API_URL}/providers/user/${userData.id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data) {
        setProvider(response.data);
        setAvailability(response.data.availability || 'available');
        setStats({
          todayJobs: response.data.todayJobs || 0,
          rating: response.data.rating || 0,
          activeTime: response.data.activeTime || 0
        });
      }
    } catch (error) {
      console.error('Error fetching provider:', error);
    }
  };

  const toggleAvailability = async () => {
    const newStatus = availability === 'available' ? 'busy' : 'available';
    setAvailability(newStatus);
    
    // Update in backend
    try {
      const token = localStorage.getItem('token');
      await axios.put(`${API_URL}/providers/${provider._id}`, {
        availability: newStatus
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    } catch (error) {
      console.error('Error updating availability:', error);
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="worker-status-page">
      <header className="worker-status-header">
        <button className="worker-status-back" onClick={() => navigate(-1)}>
          ←
        </button>
        <h1 className="worker-status-title">Worker Status</h1>
        <button className="worker-status-menu">⋮</button>
      </header>

      <div className="worker-status-content">
        <div className="worker-profile-section">
          <div className="worker-profile-avatar">
            {user.name?.charAt(0)?.toUpperCase() || '👤'}
          </div>
          <h2 className="worker-profile-name">{user.name || 'Worker'}</h2>
          <p className="worker-profile-role">
            {provider?.serviceCategory || 'Service Provider'} • {provider?.rating?.toFixed(1) || '4.8'}★
          </p>
        </div>

        <div className="current-status-section">
          <h3 className="current-status-label">Current Status</h3>
          <button 
            className={`current-status-circle ${availability === 'available' ? 'active' : ''}`}
            onClick={toggleAvailability}
          >
            <div className="status-checkmark">✓</div>
            <div className="status-text">Active</div>
          </button>
          <p className="status-tap-hint">Tap to switch to Busy status</p>
        </div>

        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-content">
              <div className="stat-value">{stats.todayJobs}</div>
              <div className="stat-label">Today's Jobs</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-content">
              <div className="stat-value">{stats.rating.toFixed(1)}</div>
              <div className="stat-label">Rating</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏰</div>
            <div className="stat-content">
              <div className="stat-value">{stats.activeTime}h</div>
              <div className="stat-label">Active Time</div>
            </div>
          </div>
        </div>

        <div className="recent-activity-section">
          <div className="section-header">
            <h3 className="section-title">Recent Activity</h3>
            <button className="view-all-link">View All</button>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon">💼</div>
              <div className="activity-content">
                <div className="activity-title">Job Completed</div>
                <div className="activity-meta">+$45 • 15 minutes ago</div>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">⏰</div>
              <div className="activity-content">
                <div className="activity-title">New Booking</div>
                <div className="activity-meta">Pending • 1 hour ago</div>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">⭐</div>
              <div className="activity-content">
                <div className="activity-title">New Review</div>
                <div className="activity-meta">5.0 • 2 hours ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkerStatus;

