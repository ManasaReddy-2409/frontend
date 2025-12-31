import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Booking.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

const Booking = () => {
  const { providerId } = useParams();
  const navigate = useNavigate();
  const [provider, setProvider] = useState(null);
  const [formData, setFormData] = useState({
    serviceType: '',
    description: '',
    address: '',
    scheduledDate: '',
    contactPhone: '',
    contactEmail: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchProvider = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/providers/${providerId}`);
      setProvider(response.data);
      setFormData(prev => ({
        ...prev,
        serviceType: response.data.serviceCategory || 'plumbing'
      }));
    } catch (error) {
      console.error('Error fetching provider:', error);
      // Try to get provider from local data as fallback
      try {
        const { indianProviders } = require('../data/indianProviders');
        const foundProvider = indianProviders.find(p => p._id === providerId);
        if (foundProvider) {
          setProvider(foundProvider);
          setFormData(prev => ({
            ...prev,
            serviceType: foundProvider.serviceCategory || 'plumbing'
          }));
        } else {
          // Set default provider data for testing
          setProvider({
            _id: providerId,
            businessName: 'Service Provider',
            serviceCategory: 'plumbing'
          });
        }
      } catch (localError) {
        // Set default provider data for testing
        setProvider({
          _id: providerId,
          businessName: 'Service Provider',
          serviceCategory: 'plumbing'
        });
      }
    }
  }, [providerId]);

  useEffect(() => {
    fetchProvider();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userLocation = JSON.parse(localStorage.getItem('userLocation') || '{}');
    
    // Set default values for testing
    setFormData(prev => ({
      ...prev,
      contactEmail: user.email || 'test@example.com',
      contactPhone: user.phone || '+91-9876543210',
      address: userLocation.address || user.address || '123 MG Road, Vijayawada, Andhra Pradesh 520001',
      description: 'Need professional service for my requirement. Please contact me for more details.',
      serviceType: prev.serviceType || 'plumbing'
    }));
  }, [providerId, fetchProvider]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const token = localStorage.getItem('token');

    if (!token) {
      navigate('/login');
      return;
    }

    // Validate user has ID
    if (!user.id) {
      setError('Please login again. User session expired.');
      setTimeout(() => navigate('/login'), 2000);
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/bookings`, {
        serviceType: formData.serviceType,
        description: formData.description,
        address: formData.address,
        scheduledDate: formData.scheduledDate,
        contactPhone: formData.contactPhone,
        contactEmail: formData.contactEmail,
        customerId: user.id,
        providerId: providerId
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.data && response.data.booking) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/providers');
        }, 3000);
      } else {
        setError('Booking created but no confirmation received.');
      }
    } catch (error) {
      console.error('Booking error:', error);
      if (error.response) {
        setError(error.response.data?.message || error.response.data?.error || 'Booking failed. Please try again.');
      } else if (error.request) {
        setError('Cannot connect to server. Please make sure the backend is running.');
      } else {
        setError('Booking failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="booking-page">
        <div className="container">
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>Booking Request Sent!</h2>
            <p>Your service request has been sent to the provider. They will contact you soon.</p>
            {formData.address && (
              <div className="address-share-section">
                <h3>📍 Your Address Shared with Provider</h3>
                <div className="shared-address-box">
                  <p className="shared-address">{formData.address}</p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(formData.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ marginTop: '12px' }}
                  >
                    🗺️ View on Google Maps
                  </a>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(formData.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-success"
                    style={{ marginTop: '8px' }}
                  >
                    📍 Get Directions to Your Location
                  </a>
                  <p className="provider-note">
                    The provider has been notified and will receive directions to this address.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="container">
        <h1 className="booking-title">Request Service</h1>
        
        {provider && (
          <div className="provider-summary">
            <h3>Service Provider: {provider.businessName}</h3>
            <p>Category: {provider.serviceCategory}</p>
          </div>
        )}

        <div className="booking-card">
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-row">
            <div className="form-group">
              <label className="form-label">Service Type</label>
              <input
                type="text"
                name="serviceType"
                className="input"
                value={formData.serviceType}
                onChange={handleChange}
                placeholder="e.g., Plumbing, Construction, Electrical"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Scheduled Date & Time</label>
              <input
                type="datetime-local"
                name="scheduledDate"
                className="input"
                value={formData.scheduledDate}
                onChange={handleChange}
                min={new Date().toISOString().slice(0, 16)}
                required
              />
              <small className="form-hint">Select a future date and time</small>
            </div>
            </div>

            <div className="form-group">
              <label className="form-label">Service Description</label>
              <textarea
                name="description"
                className="input textarea"
                rows="4"
                placeholder="Describe the work you need done..."
                value={formData.description}
                onChange={handleChange}
                required
              />
              <small className="form-hint">Default: "Need professional service for my requirement. Please contact me for more details."</small>
            </div>

            <div className="form-group">
              <label className="form-label">Service Address</label>
              <input
                type="text"
                name="address"
                className="input"
                placeholder="Enter the address where service is needed"
                value={formData.address}
                onChange={handleChange}
                required
              />
              <small className="form-hint">Default: "123 MG Road, Vijayawada, Andhra Pradesh 520001"</small>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Contact Phone</label>
                <input
                  type="tel"
                  name="contactPhone"
                  className="input"
                  placeholder="Your phone number"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  required
                />
                <small className="form-hint">Default: "+91-9876543210"</small>
              </div>

              <div className="form-group">
                <label className="form-label">Contact Email</label>
                <input
                  type="email"
                  name="contactEmail"
                  className="input"
                  placeholder="Your email address"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  required
                />
                <small className="form-hint">Default: "test@example.com"</small>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Sending Request...' : 'Send Request'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;

