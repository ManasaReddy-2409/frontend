import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import api from '../utils/api';
import './Auth.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

const WorkerLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: '',
    countryCode: '+1'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
    setFormData({
      ...formData,
      phone: value
    });
    setError('');
  };

  const handleCountryCodeChange = (e) => {
    setFormData({
      ...formData,
      countryCode: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.phone || formData.phone.length < 10) {
      setError('Please enter a valid phone number');
      setLoading(false);
      return;
    }

    try {
      const fullPhone = `${formData.countryCode}${formData.phone}`;
      
      // Send OTP to phone number (with fallback)
      const response = await api.post('/otp/send', { phone: fullPhone });

      if (response.data.success) {
        // Clean phone number for consistent storage
        const cleanPhone = fullPhone.replace(/[\s\-()]/g, '');
        
        // Store cleaned phone number and mark as worker
        localStorage.setItem('phoneNumber', cleanPhone);
        localStorage.setItem('userRole', 'worker');
        
        // Show OTP in development mode
        if (response.data.otp) {
          console.log('🔐 OTP (Development):', response.data.otp);
          console.log('📱 Phone number:', cleanPhone);
          alert(`Development Mode: Your OTP is ${response.data.otp}\n\nPhone: ${cleanPhone}\n\nIn production, this would be sent via SMS.`);
        }
        
        // Navigate to OTP page with worker flag
        navigate(`/worker/otp?phone=${encodeURIComponent(cleanPhone)}`);
      } else {
        setError(response.data.message || 'Failed to send OTP. Please try again.');
      }
    } catch (error) {
      console.error('OTP send error:', error);
      if (error.response) {
        setError(error.response.data?.message || 'Failed to send OTP. Please try again.');
      } else if (error.request) {
        setError('Cannot connect to server. Please make sure the backend is running.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-header">
        <div className="login-icon-circle">
          <div className="phone-icon">👤</div>
        </div>
        <h1 className="login-welcome">Worker Login</h1>
        <p className="login-instruction">Enter your phone number to continue</p>
      </div>

      <div className="login-card">
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label">PHONE NUMBER</label>
            <div className="phone-input-group">
              <div className="country-code-selector">
                <span className="flag-icon">🏳️</span>
                <select 
                  className="country-code"
                  value={formData.countryCode}
                  onChange={handleCountryCodeChange}
                >
                  <option value="+1">+1</option>
                  <option value="+91">+91</option>
                  <option value="+44">+44</option>
                </select>
                <span className="dropdown-arrow">▼</span>
              </div>
              <input
                type="tel"
                name="phone"
                className="phone-input"
                placeholder="000 000 0000"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-send-otp" disabled={loading}>
            {loading ? 'Sending...' : 'Send OTP'}
          </button>
        </form>

        <p className="login-footer">
          Need help? <a href="#" className="signup-link">Contact Support</a>
        </p>
      </div>
    </div>
  );
};

export default WorkerLogin;



