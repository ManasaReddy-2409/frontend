import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

/* ICON MAP */
const CATEGORY_ICONS = {
  Plumbing: "🔧",
  Electrical: "⚡",
  Carpentry: "🪚",
  Painting: "🎨",
  Cleaning: "🧹",
};

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [workers, setWorkers] = useState([]);
  const [categories, setCategories] = useState([]);
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    if (!token) return;

    const load = async () => {
      const headers = { Authorization: `Bearer ${token}` };

      try {
        const s = await fetch(`${API_URL}/admin/stats`, { headers }).then(r => r.json());
        const w = await fetch(`${API_URL}/admin/providers?limit=3`, { headers }).then(r => r.json());
        const c = await fetch(`${API_URL}/admin/categories`, { headers }).then(r => r.json());

        setStats(s || {});
        setWorkers(w.providers || []);

        /* FALLBACK DATA */
        setCategories(
          c.categories?.length
            ? c.categories
            : [
                { _id: 1, name: "Plumbing", workersCount: 6 },
                { _id: 2, name: "Electrical", workersCount: 5 },
                { _id: 3, name: "Carpentry", workersCount: 8 },
                { _id: 4, name: "Painting", workersCount: 5 },
              ]
        );
      } catch (err) {
        console.error("Dashboard load error", err);
      }
    };

    load();
  }, [token]);

  if (!token) return <div className="admin-center">Please login</div>;

  return (
    <div className="admin-dashboard-page">
      <div className="admin-center">

        {/* HEADER */}
        <div className="dashboard-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage workers and categories</p>
          </div>

          <div className="admin-user">
            <div className="avatar">A</div>
            <span>Admin User</span>

            {/* LOGOUT ICON */}
            <button
              className="logout-icon-btn"
              onClick={() => {
                localStorage.removeItem("adminToken");
                window.location = "/login";
              }}
            >
              ⎋
            </button>
          </div>
        </div>

        {/* NAVBAR */}
       <div className="admin-navbar">
          <button onClick={() => window.location="/admin/workers"}>Worker Management</button>
          <button onClick={() => window.location="/admin/categories"}>Category Management</button>
          <button onClick={() => window.location="/admin/users"}>User Management</button>
          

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

        {/* STATS */}
        <div className="stats-grid">
          <StatCard icon="👥" color="blue" label="Total Workers" value={stats.totalProviders || 0} />
          <StatCard icon="✅" color="green" label="Active Workers" value={stats.activeProviders || 10} />
          <StatCard icon="⏳" color="orange" label="Busy Workers" value={stats.busyProviders || 0} />
          <StatCard icon="📁" color="dark" label="Total Categories" value={categories.length} />
        </div>

        {/* WORKERS */}
        <div className="section">
          <div className="section-header">
            <h3>Workers Management</h3>
            <button className="primary-btn" onClick={() => window.location="/admin/workers"}>
              + Add Worker
            </button>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Worker Name</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {workers.map(w => (
                <tr key={w._id}>
                  <td>
                    <div className="worker">
                      <div className="avatar sm">{w.businessName?.[0]}</div>
                      {w.businessName}
                    </div>
                  </td>
                  <td>{w.serviceCategory}</td>
                  <td>
                    <span className="badge available">Active</span>
                    
                  </td>
                  <td>
                    <button className="icon-btn">✏️</button>
                    <button className="icon-btn danger">🗑</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CATEGORIES */}
        <div className="section">
          <div className="section-header">
            <h3>Categories</h3>
            <button className="primary-btn" onClick={() => window.location="/admin/categories/add"}>
              + Add Category
            </button>
          </div>

          <div className="category-grid">
            {categories.map(cat => (
              <div className="category-card" key={cat._id}>
                <div className="category-icon">
                  {CATEGORY_ICONS[cat.name] || "🛠"}
                </div>
                <div className="category-name">{cat.name}</div>
                <div className="category-count">{cat.workersCount} workers</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

/* STAT CARD */
function StatCard({ icon, color, label, value }) {
  return (
    <div className="stat-card">
      <div className={`icon ${color}`}>{icon}</div>
      <div>
        <p>{label}</p>
        <h2>{value}</h2>
      </div>
    </div>
  );
}
