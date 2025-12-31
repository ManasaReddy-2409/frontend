import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Providers.css';
import { indianProviders } from '../data/indianProviders';
import BottomNav from '../components/BottomNav';
import EmptyState from './EmptyState';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

const Providers = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const CONTACT_NUMBER = '+917032042792';
  const [providers, setProviders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    serviceCategory: searchParams.get('serviceCategory') || '',
    city: ''
  });

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API_URL}/services/categories`);
      // backend may return { categories: [...] } or an array directly
      const data = response.data;
      setCategories(data.categories || data || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProviders = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      // pass both category (id) and serviceCategory (name) when available
      if (filters.category) params.category = filters.category;
      if (filters.serviceCategory) params.serviceCategory = filters.serviceCategory;
      if (filters.city) params.city = filters.city;

      const response = await axios.get(`${API_URL}/providers`, { params });
      // Normalize response: backend may return array or object
      let fetchedProviders = Array.isArray(response.data) ? response.data : (response.data && response.data.providers) ? response.data.providers : [];

      // If no results from backend, fallback to bundled indianProviders using flexible matching
      if (!fetchedProviders || fetchedProviders.length === 0) {
        const catKey = (filters.category || '').toString().toLowerCase();
        const svcKey = (filters.serviceCategory || '').toString().toLowerCase();

        fetchedProviders = indianProviders.filter(provider => {
          const provCat = (provider.serviceCategory || '').toString().toLowerCase();

          if (catKey) {
            // allow exact, contains or reversed contains matches (electrician ~ electrical)
            if (!(provCat === catKey || provCat.includes(catKey) || catKey.includes(provCat) || provCat === svcKey)) {
              return false;
            }
          }

          if (filters.city && !provider.address.city.toLowerCase().includes(filters.city.toLowerCase())) {
            return false;
          }
          return true;
        });
      }
      
      setProviders(fetchedProviders);
    } catch (error) {
      console.error('Error fetching providers:', error);
      // Use Indian providers as fallback
      const filteredProviders = indianProviders.filter(provider => {
        if (filters.category && provider.serviceCategory !== filters.category) {
          return false;
        }
        if (filters.city && !provider.address.city.toLowerCase().includes(filters.city.toLowerCase())) {
          return false;
        }
        return true;
      });
      setProviders(filteredProviders);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchCategories();
    fetchProviders();
  }, [filters, fetchProviders]);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchProviders();
    }
  };

  const selectedCategory = categories.find(c => (c._id || c.id || c.name) === filters.category || c.name === filters.serviceCategory);

  const CATEGORY_ICONS = {
    electrician: '⚡',
    plumbing: '🔧',
    plumber: '🔧',
    carpentry: '🪚',
    carpenter: '🪚',
    cleaner: '🧹',
    cleaning: '🧹',
    painter: '🎨',
    gardener: '🌱',
    handyman: '🧰',
  };

  return (
    <div className="providers-page">
      <header className="providers-page-header">
        <button className="providers-back-button" onClick={() => navigate(-1)}>
          ←
        </button>
        <h1 className="providers-page-title">Available Workers</h1>
        <button className="providers-search-icon">🔍</button>
      </header>

      {selectedCategory && (
        <div className="providers-category-header">
          <span className="category-label">Category</span>
          <h2 className="category-name">{selectedCategory.icon} {selectedCategory.name}</h2>
        </div>
      )}

      {/* Category grid when no category is selected */}
      {!filters.category && categories && categories.length > 0 && (
        <div className="categories-grid container">
          {categories.map((c) => {
            const idValue = c._id || c.id || c.name;
            return (
              <div
                key={idValue}
                className="category-card"
                onClick={() => {
                  // prefer sending the human-readable name so backend filters by serviceCategory work
                  const svcName = c.name || idValue;
                  setFilters({ ...filters, category: idValue, serviceCategory: svcName });
                  navigate(`/providers?category=${encodeURIComponent(idValue)}&serviceCategory=${encodeURIComponent(svcName)}`);
                }}
              >
                <div className="category-icon">{c.icon || CATEGORY_ICONS[c.name?.toLowerCase()] || '🛠'}</div>
                <div className="category-title">{c.name}</div>
                <div className="category-count">{c.workersCount || '—'} available</div>
              </div>
            );
          })}
        </div>
      )}

      <div className="providers-results-header">
        <span className="results-count">{providers.length} workers found</span>
        <div className="sort-option">
          <span>Highest Rated</span>
          <span className="sort-icon">▼</span>
        </div>
      </div>

      <div className="container">
       
      

        <div className="providers-content">

          {/* Providers List - Full Width */}
          <div className="providers-list-full">
            {loading ? (
              <div className="spinner"></div>
            ) : providers.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="providers-grid-list">
                {providers.map((provider, index) => {
                  const distance = (Math.random() * 5 + 1).toFixed(1);
                  const isTopRated = provider.rating >= 4.7 || index < 2;
                  
                  return (
                    <Link
                      key={provider._id || provider.id}
                      to={`/provider/${provider._id || provider.id}`}
                      className="provider-card-list"
                    >
                      <div className="provider-card-header">
                        <div className="provider-avatar-large">
                          {provider.businessName?.charAt(0) || 'W'}
                        </div>
                        <div className="provider-main-info">
                          <div className="provider-name-row">
                            <h3 className="provider-name-list">{provider.businessName || 'Worker'}</h3>
                            {isTopRated && (
                              <span className="top-rated-badge">TOP RATED</span>
                            )}
                          </div>
                          <div className="provider-meta">
                            <span className={`status-badge ${provider.availability === 'available' ? 'active' : provider.availability === 'busy' ? 'busy' : 'offline'}`}>
                              {provider.availability === 'available' ? 'Active' : 
                               provider.availability === 'busy' ? 'Busy' : 
                               'Unavailable'}
                            </span>
                            <span className="provider-rating-list">
                              <span className="rating-number">{provider.rating ? provider.rating.toFixed(1) : '4.8'}</span>
                              {provider.totalReviews > 0 && (
                                <span className="reviews-count">({provider.totalReviews} reviews)</span>
                              )}
                            </span>
                          </div>
                          <div className="provider-details-row">
                            <span className="provider-experience">
                              {provider.experience || 8} years
                            </span>
                            <span className="provider-distance">
                              {distance} km
                            </span>
                          </div>
                          <div className="provider-actions">
                            <a href={`tel:${CONTACT_NUMBER}`} className="action-btn call">📞 Call</a>
                            <a href={`https://wa.me/${CONTACT_NUMBER.replace(/^\+/, '')}`} target="_blank" rel="noreferrer" className="action-btn wa">💬 WhatsApp</a>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Providers;

