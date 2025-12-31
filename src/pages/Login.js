import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import api from '../utils/api';
import './Auth.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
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
        // Clean phone number for consistent storage (same format as backend)
        const cleanPhone = fullPhone.replace(/[\s\-()]/g, '');
        
        // Store cleaned phone number for OTP verification
        localStorage.setItem('phoneNumber', cleanPhone);
        
        // For security/demo purposes we no longer display the OTP in the UI.
        // To use a demo OTP enter 987654 when backend has OTP_FAKE=true.
        
        // Navigate to OTP page with cleaned phone number
        const redirect = new URLSearchParams(location.search).get('redirect');
        if (redirect) {
          navigate(`/otp?redirect=${encodeURIComponent(redirect)}&phone=${encodeURIComponent(cleanPhone)}`);
        } else {
          navigate(`/otp?phone=${encodeURIComponent(cleanPhone)}`);
        }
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

  // Social login helper removed (unused) to avoid eslint warning

  return (
    <div className="login-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ←
      </button>
      
      <div className="login-header">
        <div className="login-icon-circle">
          <div className="phone-icon">📞</div>
        </div>
        <h1 className="login-welcome">Welcome Back!</h1>
        <p className="login-instruction">Enter your phone number to get started</p>
      </div>

      <div className="login-card">
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <div className="phone-input-group">
              <div className="country-code-selector">
                <span className="flag-icon">🇮🇳</span>
                <select 
                  className="country-code"
                  value={formData.countryCode}
                  onChange={handleCountryCodeChange}
                >
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+81">+81</option>
                  <option value="+44">+44</option>
                  <option value="+61">+61</option>
                </select>
                <span className="dropdown-arrow">▼</span>
              </div>
              <input
                type="tel"
                name="phone"
                className="phone-input"
                placeholder="(555) 000-0000"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <p className="phone-hint">We'll send you a verification code via SMS</p>
          </div>

          <button type="submit" className="btn-send-otp" disabled={loading}>
            {loading ? 'Sending...' : 'Send OTP'}
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          
        </form>

        <p className="login-footer">
          Don't have an account? <Link to="/register" className="signup-link">Sign Up</Link>
        </p>
        <div style={{textAlign:'center', marginTop:12}}>
          <Link to="/admin/login" className="btn-admin-login">Admin login</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

