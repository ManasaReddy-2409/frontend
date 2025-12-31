import React, { useState, useEffect } from 'react';
import './AdminWorkers.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

export default function EditWorker({ params }) {
  // React Router v6 passes params via useParams; but App routes render without props,
  // so we'll parse from window.location
  const id = window.location.pathname.split('/').pop();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('');
  const [experience, setExperience] = useState('');
  const [skills, setSkills] = useState('');
  const token = localStorage.getItem('adminToken');

  useEffect(() => {
    (async () => {
      const res = await fetch(`${API_URL}/admin/providers/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = await res.json();
      const p = data.provider || data;
      setName(p.businessName || '');
      setPhone(p.phone || '');
      setCategory(p.serviceCategory || '');
      setExperience(p.experience || '');
      setSkills(p.skills || '');
    })();
  }, [id, token]);

  const submit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/admin/providers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ businessName: name, phone, serviceCategory: category, experience, skills }),
    });
    if (!res.ok) {
      alert('Failed to update worker');
      return;
    }
    window.location.href = '/admin/workers';
  };

  return (
    <div className="admin-page">
      <div className="category-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => window.history.back()}>
            ←
          </button>
          <div>
            <h2>Edit Worker</h2>
            <p>Update worker details below</p>
          </div>
        </div>
      </div>

      <form onSubmit={submit}>
        <div className="form-card">
          <h4>Basic Information</h4>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input required value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input required value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <input required value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Years of Experience</label>
              <input value={experience} onChange={(e) => setExperience(e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label>Skills & Expertise</label>
            <textarea value={skills} onChange={(e) => setSkills(e.target.value)} />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="secondary-btn" onClick={() => window.history.back()}>
            Cancel
          </button>
          <button type="submit" className="primary-btn">
            Update Worker
          </button>
        </div>
      </form>
    </div>
  );
}
