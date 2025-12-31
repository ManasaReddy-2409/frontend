import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './WorkerSplash.css';

const WorkerSplash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/worker/login');
    }, 5000); // 5 seconds

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="worker-splash-screen">
      <div className="worker-splash-content">
        <div className="worker-splash-logo-container">
          <div className="worker-splash-logo-icon">
            <div className="briefcase-icon">💼</div>
          </div>
        </div>
        <h1 className="worker-splash-title">HelpMeeOut Worker</h1>
        <p className="worker-splash-subtitle">Professional Services Platform</p>
        <p className="worker-splash-version">Version 1.0.0</p>
      </div>
    </div>
  );
};

export default WorkerSplash;

