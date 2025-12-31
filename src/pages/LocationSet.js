import React from 'react';
import { useNavigate } from 'react-router-dom';
import './EnableLocation.css';

export default function LocationSet() {
  const navigate = useNavigate();
  const goToProviders = () => navigate('/providers');
  return (
    <div className="enable-location-page">
      <div className="location-container">
        <div className="location-card">
          <div className="location-icon-circle">
            <div className="location-pin-icon">📍</div>
          </div>
          <h1 className="location-title">Location Saved</h1>
          <p className="location-subtitle">We've saved your location. Now let's find professionals near you.</p>
          <div style={{display:'flex', gap:12, marginTop:18}}>
            <button className="btn-allow-location" onClick={goToProviders}>See Available Workers</button>
            <button className="btn-skip-location" onClick={() => navigate('/home')}>Go to Home</button>
          </div>
        </div>
      </div>
    </div>
  );
}
