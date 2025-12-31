import React, { useEffect, useState } from "react";
import "./AdminCategories.css";

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

const CATEGORY_ICONS = {
  plumbing: "🔧",
  electrical: "⚡",
  carpentry: "🪚",
  painting: "🎨",
  hvac: "🌡",
  cleaning: "🧹",
  electrician: "⚡",
  mechanic: "🛠",
  gardener: "🌱",
  landscaping: "🌿",
  pestcontrol: "🐜",
  acservice: "❄️",
  refrigeration: "🧊",
  welding: "🔥",
  roofing: "🏠",
  flooring: "🪵",
  tiling: "🧱",
  construction: "🏗",
  interior: "🛋",
  exterior: "🏘",
  security: "🔐",
  cctv: "📷",
  appliance: "📺",
  electronics: "💻",
  handyman: "🧰",
  movers: "🚚",
  laundry: "🧺",
  sanitation: "🚿",
};

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState(null);
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    fetch(`${API_URL}/admin/categories`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setCategories(d.categories || []));
  }, [token]);

  const deleteCategory = async (id) => {
    if (!window.confirm("Delete this category?")) return;

    await fetch(`${API_URL}/admin/categories/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    setCategories(categories.filter((c) => c._id !== id));
  };

  const editCategory = async (cat) => {
    const name = window.prompt('Category name', cat.name);
    if (!name || !name.trim()) {
      setMessage({ type: 'error', text: 'Name is required.' });
      return;
    }
    const description = window.prompt('Description', cat.description || '') || '';
    const icon = window.prompt('Icon (emoji or short text)', cat.icon || CATEGORY_ICONS[(cat.name||'').toLowerCase()] || '') || '';

    try {
      const res = await fetch(`${API_URL}/admin/categories/${cat._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: name.trim(), description: description.trim(), icon: icon.trim() }),
      });
      if (!res.ok) throw new Error('Failed to update');
      const updated = await res.json();
      setCategories(categories.map(c => c._id === cat._id ? updated.category || {...c, name: name.trim(), description: description.trim(), icon: icon.trim()} : c));
      setMessage({ type: 'success', text: 'Category updated.' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Update failed.' });
    }
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div className="admin-page">

      {/* HEADER */}
      <div className="category-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => window.history.back()}>←</button>
          <div>
            <h2>Category Management</h2>
            <p>Manage service categories and worker assignments</p>
          </div>
        </div>

        <button
          className="primary-btn"
          onClick={() => (window.location.href = "/admin/categories/add")}
        >
          + Add Category
        </button>
      </div>

      {/* NAVBAR */}
         <div className="admin-navbar">
          <button onClick={() => window.location="/admin/workers"}>Worker Management</button>
          <button onClick={() => window.location="/admin/categories"}>Category Management</button>
          <button onClick={() => window.location="/admin/users"}>User Management</button>
          <button onClick={() => window.location="/admin/dashboard"}>Admin Dashboard</button>
          

          <button
            className="logout-btn"
            onClick={() => {
              localStorage.removeItem("adminToken");
              window.location = "/admin/login";
            }}
          >
            Logout
          </button>
        </div>
      {/* TABLE */}
      <div className="table-card">
        {message && (
          <div className={`admin-message ${message.type}`}>{message.text}</div>
        )}
        <div className="table-header">
          <h3>All Categories</h3>
          <input className="search-input" placeholder="Search categories..." />
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>CATEGORY NAME</th>
              <th>DESCRIPTION</th>
              <th>WORKERS</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((c) => (
              <tr key={c._id}>
                <td>
                  <div className="row-item">
                    <div className="row-icon">
                      <div className="icon-main">{c.icon || CATEGORY_ICONS[c.name.toLowerCase()] || "🛠"}</div>
                      <div className="icon-count">{c.workersCount || 0}</div>
                    </div>
                    <div>
                      <div className="category-name">{c.name}</div>
                    </div>
                  </div>
                </td>
                <td className="muted">{c.description || "-"}</td>
                <td>
                  <span className="count-pill">{c.workersCount || 0} workers</span>
                </td>
                <td>
                  <span className="status-pill active">Active</span>
                </td>
                <td>
                  <button className="icon-btn" onClick={() => editCategory(c)}>✏️</button>
                  <button className="icon-btn danger" onClick={() => deleteCategory(c._id)}>🗑</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="table-footer">
          Showing {categories.length} of {categories.length} categories
        </div>
      </div>
    </div>
  );
}
