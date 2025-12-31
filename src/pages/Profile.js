import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';
import BottomNav from '../components/BottomNav';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const userLocation = JSON.parse(localStorage.getItem('userLocation') || '{}');
    
    setUser({
      ...userData,
      location: userLocation
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('userLocation');
    navigate('/login');
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-page">
      <header className="profile-header">
        <button className="profile-back-button" onClick={() => navigate(-1)}>
          ←
        </button>
        <h1 className="profile-header-title">Profile</h1>
        <button className="profile-settings-button">⚙️</button>
      </header>

      <div className="profile-content">
        <div className="profile-avatar-section">
          <div className="profile-avatar">
            {user.name?.charAt(0)?.toUpperCase() || '👤'}
          </div>
          <h2 className="profile-name">{user.name || 'User'}</h2>
          <p className="profile-role">Customer</p>
        </div>

        <div className="profile-section">
          <div className="profile-section-header">
            <h3 className="profile-section-title">Contact Information</h3>
            <button className="profile-edit-link">Edit</button>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Phone Number</span>
            <span className="profile-info-value">{user.phone || 'Not provided'}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">Email Address</span>
            <span className="profile-info-value">{user.email || 'Not provided'}</span>
          </div>
        </div>

        <div className="profile-section">
          <div className="profile-section-header">
            <h3 className="profile-section-title">Saved Location</h3>
            <button className="profile-edit-link">Change</button>
          </div>
          <div className="profile-location-item">
            <span className="location-icon">📍</span>
            <div className="location-details">
              <div className="location-name">Downtown Area</div>
              <div className="location-address">
                {user.location?.address || user.address || '123 Main Street, Apartment 4B, New York, NY 10001'}
              </div>
            </div>
          </div>
        </div>

        <div className="profile-actions">
          <button className="btn-profile-primary">Edit Profile</button>
          <button className="btn-profile-secondary">Change Location</button>
          <button className="btn-profile-logout" onClick={handleLogout}>
            <span className="logout-icon">🚪</span>
            Logout
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Profile;



