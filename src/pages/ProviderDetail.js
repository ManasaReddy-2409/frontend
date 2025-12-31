import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ProviderDetail.css';
import BottomNav from '../components/BottomNav';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

const ProviderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);

  const fetchProvider = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/providers/${id}`);
      const data = response.data;
      // support APIs that return { provider: {...} } or the provider object directly
      setProvider(data.provider || data);
    } catch (error) {
      console.error('Error fetching provider:', error);
      const { indianProviders } = require('../data/indianProviders');
      const foundProvider = indianProviders.find(p => p._id === id);
      if (foundProvider) setProvider(foundProvider);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/services/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchProvider();
    fetchCategories();
  }, [fetchProvider]);

  const handleBookNow = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login?redirect=/booking/' + id);
    } else {
      navigate(`/booking/${id}`);
    }
  };

  if (loading) {
    return (
      <div className="provider-detail-page">
        <div className="container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="provider-detail-page">
        <div className="container">
          <div className="error-message">
            <h2>Provider not found</h2>
            <Link to="/providers" className="btn btn-primary">
              Back to Providers
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ================= PHONE & WHATSAPP FIX ================= */
  // Use a fixed call/WhatsApp number as requested (7032042792)
  const FIXED_NUMBER = '7032042792';
  const callTel = `+91${FIXED_NUMBER}`; // for tel: link
  const waNumber = `91${FIXED_NUMBER}`; // for wa.me (no +)

  const whatsappMessage = encodeURIComponent(
    `Hi ${provider.businessName}, I found your service on HelpMeeOut and would like to connect.`
  );
  /* ======================================================== */

  const category = categories.find(c => c.id === provider.serviceCategory);
  const categoryName = category?.name || provider.serviceCategory;

  const availabilityStatus =
    provider.availability === 'available'
      ? 'Active'
      : provider.availability === 'busy'
      ? 'Busy'
      : 'Unavailable';

  return (
    <div className="provider-detail-page">
      <header className="worker-contact-header">
        <button className="worker-contact-back" onClick={() => navigate(-1)}>
          ←
        </button>
        <h1 className="worker-contact-title">Worker Contact</h1>
        <div style={{ width: '40px' }}></div>
      </header>

      <div className="worker-contact-content">
        <div className="worker-profile-section">
          <div className="worker-avatar-large">
            {provider.businessName.charAt(0)}
          </div>

          <h2 className="worker-name">{provider.businessName}</h2>

          <p className="worker-professions">
            {categoryName} • {provider.experience || 5} Years
          </p>

          <div className="worker-badges">
            <span className="worker-badge experience-badge">
              {provider.experience || 5} Years
            </span>
            <span className="worker-badge rating-badge">
              {provider.rating ? provider.rating.toFixed(1) : '4.8'} (
              {provider.totalReviews || 127})
            </span>
          </div>

          <div
            className={`availability-badge-large ${
              provider.availability === 'available' ? 'available' : ''
            }`}
          >
            {availabilityStatus} Now
          </div>
        </div>

        <div className="service-details-section">
          <div className="service-detail-item">
            <span className="service-detail-icon">📍</span>
            <div className="service-detail-content">
              <span className="service-detail-label">Service Area</span>
              <span className="service-detail-value">
                {provider.address?.city || 'Downtown'},{' '}
                {provider.address?.state || 'Midtown'}
              </span>
            </div>
          </div>

          <div className="service-detail-item">
            <span className="service-detail-icon">🧭</span>
            <div className="service-detail-content">
              <span className="service-detail-label">Distance from You</span>
              <span className="service-detail-value">2.3 km away</span>
            </div>
          </div>
        </div>

        {/* ================= CONTACT ACTIONS ================= */}
        <div className="contact-actions-section">
          <a href={`tel:${callTel}`} className="btn-contact btn-call">
            <span className="contact-icon">📞</span>
            Call Worker
          </a>

          <a
            href={`https://wa.me/${waNumber}?text=${whatsappMessage}`}
            className="btn-contact btn-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon">💬</span>
            Chat on WhatsApp
          </a>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              provider.address?.fullAddress || provider.address?.city || ''
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-contact btn-map"
          >
            <span className="contact-icon">📍</span>
            View on Map
          </a>

          <button className="btn-contact btn-book" onClick={handleBookNow}>
            <span className="contact-icon">🛒</span>
            Book Now
          </button>
        </div>
        {/* =================================================== */}
      </div>

      <BottomNav />
    </div>
  );
};

export default ProviderDetail;
