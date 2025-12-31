import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Splash.css';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 5000); // 5 seconds

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash-screen">
      <div className="splash-content">
        <div className="splash-logo-container">
          <div className="splash-logo-icon">
            <div className="handshake-icon">
              <div className="hand blue-hand">🤝</div>
              <div className="wrench-icon">🔧</div>
            </div>
          </div>
        </div>
        <h1 className="splash-title">HelpMeeOut</h1>
        <p className="splash-subtitle">Connecting you to skilled workers instantly</p>
      </div>
    </div>
  );
};

export default Splash;
