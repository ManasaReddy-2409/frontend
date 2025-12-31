import React, { useState } from "react";
import "./AdminWorkers.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

export default function AddWorker() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [experience, setExperience] = useState("");
  const [skills, setSkills] = useState("");

  const token = localStorage.getItem("adminToken");

  const submit = async (e) => {
    e.preventDefault();

    if (!category.trim()) {
      alert("Category is required");
      return;
    }

    const res = await fetch(`${API_URL}/admin/providers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        businessName: name,
        phone,
        serviceCategory: category.toLowerCase().trim(),
        experience,
        skills,
        status: "active", // REQUIRED
      }),
    });

    if (!res.ok) {
      alert("Failed to save worker");
      return;
    }

    // Redirect to worker management
    window.location.href = "/admin/workers";
  };

  return (
    <div className="admin-page">
      {/* HEADER */}
      <div className="category-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => window.history.back()}>
            ←
          </button>
          <div>
            <h2>Add New Worker</h2>
            <p>Fill the worker details below</p>
          </div>
        </div>
      </div>

      {/* FORM */}
      <form onSubmit={submit}>
        <div className="form-card">
          <h4>Basic Information</h4>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter full name"
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <input
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Electrician, Plumber, Construction"
              />
            </div>

            <div className="form-group">
              <label>Years of Experience</label>
              <input
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="e.g. 5"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Skills & Expertise</label>
            <textarea
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
              placeholder="e.g. Wiring, Switchboard repair, Maintenance"
            />
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="form-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => window.history.back()}
          >
            Cancel
          </button>

          <button type="submit" className="primary-btn">
            Save Worker
          </button>
        </div>
      </form>
    </div>
  );
}
