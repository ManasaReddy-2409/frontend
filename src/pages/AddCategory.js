import React, { useState } from "react";
import "./AdminCategories.css";

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

export default function AddCategory() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("");
  const [error, setError] = useState("");
  const token = localStorage.getItem("adminToken");

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/admin/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, description, icon }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");

      // ✅ Redirect after save
      window.location.href = "/admin/categories";
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="admin-page">
      {/* ===== HEADER ===== */}
      <div className="add-header">
        <button className="back-btn" onClick={() => window.history.back()}>
          ←
        </button>

        <div>
          <h2>Add Category</h2>
          <p>Fill category details below</p>
        </div>
      </div>

      {error && <div className="admin-error">{error}</div>}

      {/* ===== FORM ===== */}
      <div className="form-card">
        <form onSubmit={submit}>
          <div className="form-row">
            <div className="form-group">
              <label>Category Name *</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Plumbing"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Water system installation and repairs"
              />
            </div>

            <div className="form-group">
              <label>Icon (emoji or short text)</label>
              <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
                <input
                  value={icon}
                  onChange={(e) => setIcon(e.target.value)}
                  placeholder="e.g. 🔧 or 🧺"
                />
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
  {[
    '🔧','⚡','🧹','🎨','🏗','🚗','📷','🧺',
    '🔨','🪚','🧰','🧱','💡','🔌','📺','❄️',
    '🧽','🧼','🚿','🧴','🖌️','🚕','🚚',
    '📸','🎥','🌱','🪴','🔐'
  ].map(e => (
    <button
      type="button"
      key={e}
      onClick={() => setIcon(e)}
      className="icon-suggest"
    >
      {e}
    </button>
  ))}
</div>

              </div>
            </div>
          </div>

          {/* ✅ BUTTONS BELOW DESCRIPTION */}
          <div className="form-actions">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => window.history.back()}
            >
              Cancel
            </button>

            <button type="submit" className="primary-btn">
              Save Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
