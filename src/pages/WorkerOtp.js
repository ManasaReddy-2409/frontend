import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import api from '../utils/api';
import './Auth.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

const WorkerOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resent, setResent] = useState(false);
  const [timer, setTimer] = useState(180); // 3 minutes
  const inputRefs = useRef([]);

  const phoneNumber = new URLSearchParams(location.search).get('phone') || 
                      localStorage.getItem('phoneNumber') || 
                      '+1 (555) 000-0000';

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6).replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    for (let i = 0; i < 6; i++) {
      newOtp[i] = pastedData[i] || '';
    }
    setOtp(newOtp);
    if (pastedData.length === 6) {
      inputRefs.current[5]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      setError('Please enter the complete 6-digit code.');
      setLoading(false);
      return;
    }

    try {
      const cleanPhone = phoneNumber.replace(/[\s\-\(\)]/g, '');
      console.log('Verifying OTP for phone:', cleanPhone);
      
      const response = await api.post('/otp/verify', { phone: cleanPhone, otp: otpCode, isWorker: true });

      if (response.data.success) {
        // Update user role to worker if needed
        const userData = response.data.user;
        if (userData.role !== 'provider' && userData.role !== 'worker') {
          // Update user role to worker
          try {
            await axios.put(`${API_URL}/auth/user/${userData.id}`, {
              role: 'provider'
            }, {
              headers: {
                Authorization: `Bearer ${response.data.token}`
              }
            });
            userData.role = 'provider';
          } catch (err) {
            console.error('Failed to update user role:', err);
          }
        }

        localStorage.setItem('otpVerified', 'true');
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(userData));
        
        const isNewUser = response.data.isNewUser;
        
        // Worker flow: OTP → Worker Registration (if new) or Worker Status
        if (isNewUser) {
          navigate('/worker/register');
        } else {
          navigate('/worker/status');
        }
      } else {
        setError(response.data.message || 'Invalid OTP. Please try again.');
      }
    } catch (error) {
      console.error('OTP verify error:', error);
      if (error.response) {
        setError(error.response.data?.message || 'Invalid OTP. Please try again.');
      } else if (error.request) {
        setError('Cannot connect to server. Please make sure the backend is running.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      setResent(true);
      setError('');
      
      const cleanPhone = phoneNumber.replace(/[\s\-\(\)]/g, '');
      console.log('Resending OTP for phone:', cleanPhone);
      
      const response = await api.post('/otp/resend', { phone: cleanPhone });

      if (response.data.success) {
        setTimer(180);
        
        if (response.data.otp) {
          console.log('🔐 Resent OTP (Development):', response.data.otp);
          alert(`Development Mode: Your new OTP is ${response.data.otp}\n\nIn production, this would be sent via SMS.`);
        }
      } else {
        setError(response.data.message || 'Failed to resend OTP. Please try again.');
      }
    } catch (error) {
      console.error('OTP resend error:', error);
      if (error.response) {
        setError(error.response.data?.message || 'Failed to resend OTP. Please try again.');
      } else {
        setError('Cannot connect to server. Please make sure the backend is running.');
      }
    } finally {
      setTimeout(() => setResent(false), 3000);
    }
  };

  return (
    <div className="otp-page">
      <button className="otp-back-button" onClick={() => navigate(-1)}>
        ←
      </button>

      <div className="otp-container">
        <div className="otp-icon-circle">
          <div className="lock-icon">🔒</div>
        </div>

        <h1 className="otp-title">Verify Code</h1>
        <p className="otp-instruction">Please enter the verification code sent to</p>
        <p className="otp-phone-number">{phoneNumber}</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="otp-form">
          <div className="otp-inputs">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={el => inputRefs.current[index] = el}
                type="text"
                inputMode="numeric"
                maxLength={1}
                className="otp-input"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                autoFocus={index === 0}
              />
            ))}
          </div>

          <button type="submit" className="btn-verify-otp" disabled={loading || otp.join('').length !== 6}>
            {loading ? 'Verifying...' : 'Verify & Continue'}
          </button>
        </form>

        <div className="otp-footer">
          {timer > 0 ? (
            <p className="otp-timer">Code expires in {formatTime(timer)}</p>
          ) : (
            <p className="otp-timer-expired">Code expired</p>
          )}
          
          <p className="otp-resend">
            Didn't receive the code?{' '}
            <button 
              className="resend-link" 
              onClick={handleResend}
              disabled={timer > 0 && !resent}
            >
              {resent ? 'Resent' : 'Resend'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default WorkerOtp;

