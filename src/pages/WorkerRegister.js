import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './WorkerRegister.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

const WorkerRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    assignedCategory: '',
    skills: '',
    experience: '',
    serviceArea: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  React.useEffect(() => {
    if (user.phone) {
      setFormData(prev => ({
        ...prev,
        phone: user.phone
      }));
    }
  }, [user]);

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

    try {
      // Create service provider profile
      const response = await axios.post(`${API_URL}/providers`, {
        businessName: formData.fullName,
        phone: formData.phone,
        serviceCategory: formData.assignedCategory,
        skills: formData.skills.split(',').map(s => s.trim()),
        experience: parseInt(formData.experience),
        serviceArea: formData.serviceArea,
        description: `Experienced ${formData.assignedCategory} professional with ${formData.experience} years of experience.`
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.data) {
        // Update user name
        await axios.put(`${API_URL}/auth/user/${user.id}`, {
          name: formData.fullName
        }, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        navigate('/worker/status');
      }
    } catch (error) {
      console.error('Registration error:', error);
      if (error.response) {
        setError(error.response.data?.message || 'Registration failed. Please try again.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="worker-register-page">
      <header className="worker-register-header">
        <button className="worker-register-back" onClick={() => navigate(-1)}>
          ←
        </button>
        <h1 className="worker-register-title">Register Worker</h1>
        <div style={{ width: '40px' }}></div>
      </header>

      <div className="worker-register-content">
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="worker-register-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="fullName"
              className="input"
              placeholder="Enter worker's full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <div className="phone-input-group">
              <div className="country-code-selector">
                <span className="flag-icon">🏳️</span>
                <span className="country-code">+1</span>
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
          </div>

          <div className="form-group">
            <label className="form-label">Assigned Category</label>
            <select
              name="assignedCategory"
              className="input"
              value={formData.assignedCategory}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
              <option value="plumbing">Plumbing</option>
              <option value="electrical">Electrical</option>
              <option value="carpentry">Carpentry</option>
              <option value="cleaning">Cleaning</option>
              <option value="painting">Painting</option>
              <option value="gardening">Gardening</option>
              <option value="construction">Construction</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Skills</label>
            <input
              type="text"
              name="skills"
              className="input"
              placeholder="Enter skills (comma separated)"
              value={formData.skills}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Experience (Years)</label>
            <input
              type="number"
              name="experience"
              className="input"
              placeholder="Enter years of experience"
              value={formData.experience}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Service Area</label>
            <select
              name="serviceArea"
              className="input"
              value={formData.serviceArea}
              onChange={handleChange}
              required
            >
              <option value="">Select service area</option>
              <option value="Downtown">Downtown</option>
              <option value="Midtown">Midtown</option>
              <option value="Uptown">Uptown</option>
              <option value="City Center">City Center</option>
            </select>
          </div>

          <button type="submit" className="btn-register-worker" disabled={loading}>
            {loading ? 'Registering...' : 'Register Worker'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default WorkerRegister;



