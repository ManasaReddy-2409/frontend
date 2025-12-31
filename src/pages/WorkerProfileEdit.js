import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './WorkerProfileEdit.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

const WorkerProfileEdit = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    serviceRadius: 25,
    skills: [],
    experience: 5,
    serviceArea: 'Downtown, City Center',
    preferredContact: ['call', 'whatsapp'],
    about: 'Experienced professional with 5+ years in residential and commercial services. Committed to quality work and customer satisfaction.'
  });
  const [availableSkills, setAvailableSkills] = useState([
    'Plumbing', 'Electrical', 'HVAC', 'Carpentry', 'Painting', 'Cleaning'
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch existing profile data
    fetchProfileData();
  }, []);

  const fetchProfileData = async () => {
    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      const response = await axios.get(`${API_URL}/providers/user/${user.id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data) {
        setFormData(prev => ({
          ...prev,
          serviceRadius: response.data.serviceRadius || 25,
          skills: response.data.skills || [],
          experience: response.data.experience || 5,
          serviceArea: response.data.serviceArea || 'Downtown, City Center',
          about: response.data.description || prev.about
        }));
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const handleSkillToggle = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleContactToggle = (type) => {
    setFormData(prev => ({
      ...prev,
      preferredContact: prev.preferredContact.includes(type)
        ? prev.preferredContact.filter(c => c !== type)
        : [...prev.preferredContact, type]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      await axios.put(`${API_URL}/providers/user/${user.id}`, {
        serviceRadius: formData.serviceRadius,
        skills: formData.skills,
        experience: formData.experience,
        serviceArea: formData.serviceArea,
        preferredContact: formData.preferredContact,
        description: formData.about
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      navigate('/worker/status');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="worker-profile-edit-page">
      <header className="worker-profile-edit-header">
        <button className="worker-profile-edit-back" onClick={() => navigate(-1)}>
          ←
        </button>
        <h1 className="worker-profile-edit-title">Edit Profile</h1>
        <div style={{ width: '40px' }}></div>
      </header>

      <div className="worker-profile-edit-content">
        <form onSubmit={handleSubmit} className="worker-profile-edit-form">
          <div className="edit-section">
            <h3 className="edit-section-title">Service Radius</h3>
            <p className="edit-section-subtitle">Maximum distance you can travel</p>
            <div className="slider-container">
              <input
                type="range"
                min="0"
                max="50"
                value={formData.serviceRadius}
                onChange={(e) => setFormData({...formData, serviceRadius: parseInt(e.target.value)})}
                className="radius-slider"
              />
              <div className="slider-labels">
                <span>0 km</span>
                <span className="slider-value">{formData.serviceRadius} km</span>
                <span>50 km</span>
              </div>
            </div>
          </div>

          <div className="edit-section">
            <h3 className="edit-section-title">Skills</h3>
            <p className="edit-section-subtitle">Select your skills</p>
            <div className="skills-container">
              {availableSkills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  className={`skill-tag ${formData.skills.includes(skill) ? 'selected' : ''}`}
                  onClick={() => handleSkillToggle(skill)}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <div className="edit-section">
            <h3 className="edit-section-title">Experience</h3>
            <p className="edit-section-subtitle">Years of experience</p>
            <input
              type="number"
              className="edit-input"
              value={formData.experience}
              onChange={(e) => setFormData({...formData, experience: parseInt(e.target.value)})}
              min="0"
            />
          </div>

          <div className="edit-section">
            <h3 className="edit-section-title">Service Area</h3>
            <p className="edit-section-subtitle">Primary location</p>
            <input
              type="text"
              className="edit-input"
              value={formData.serviceArea}
              onChange={(e) => setFormData({...formData, serviceArea: e.target.value})}
            />
          </div>

          <div className="edit-section">
            <h3 className="edit-section-title">Preferred Contact</h3>
            <p className="edit-section-subtitle">How customers can reach you</p>
            <div className="contact-options">
              <label className="contact-checkbox">
                <input
                  type="checkbox"
                  checked={formData.preferredContact.includes('call')}
                  onChange={() => handleContactToggle('call')}
                />
                <span className="checkmark"></span>
                Call
              </label>
              <label className="contact-checkbox">
                <input
                  type="checkbox"
                  checked={formData.preferredContact.includes('whatsapp')}
                  onChange={() => handleContactToggle('whatsapp')}
                />
                <span className="checkmark"></span>
                WhatsApp
              </label>
            </div>
          </div>

          <div className="edit-section">
            <h3 className="edit-section-title">About</h3>
            <p className="edit-section-subtitle">Short bio</p>
            <textarea
              className="edit-textarea"
              value={formData.about}
              onChange={(e) => setFormData({...formData, about: e.target.value})}
              rows="4"
            />
          </div>

          <button type="submit" className="btn-save-profile" disabled={loading}>
            {loading ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default WorkerProfileEdit;



