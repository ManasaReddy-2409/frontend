import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './BottomNav.css';

const BottomNav = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <nav className="bottom-nav">
      <Link 
        to="/history" 
        className={`bottom-nav-item ${isActive('/history') ? 'active' : ''}`}
      >
        <span className="bottom-nav-icon">🕐</span>
        <span className="bottom-nav-label">History</span>
      </Link>
      <Link 
        to="/home" 
        className={`bottom-nav-item ${isActive('/home') ? 'active' : ''}`}
      >
        <span className="bottom-nav-icon">🏠</span>
        <span className="bottom-nav-label">Home</span>
      </Link>
      <Link 
        to="/profile" 
        className={`bottom-nav-item ${isActive('/profile') ? 'active' : ''}`}
      >
        <span className="bottom-nav-icon">👤</span>
        <span className="bottom-nav-label">Profile</span>
      </Link>
    </nav>
  );
};

export default BottomNav;

