import React, { useEffect, useState, useCallback } from "react";
import "./AdminWorkers.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

export default function AdminWorkers() {
  const [workers, setWorkers] = useState([]);
  const [search, setSearch] = useState("");
  const token = localStorage.getItem("adminToken");

  const load = useCallback(async () => {
    const res = await fetch(`${API_URL}/admin/providers`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setWorkers(data.providers || []);
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="admin-page">
      {/* HEADER */}
      <div className="category-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => window.history.back()}>
            ←
          </button>
          <div>
            <h2>Worker Management</h2>
            <p>Manage worker profiles, status, and assignments</p>
          </div>
        </div>

        <button
          className="primary-btn"
          onClick={() => (window.location = "/admin/workers/add")}
        >
          + Add Worker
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

      {/* STATS */}
      <div className="stats-row">
        <div className="stat-card">
          <h4>Total Workers</h4>
          <p>{workers.length}</p>
        </div>

        <div className="stat-card active">
          <h4>Active</h4>
          <p>{Math.min(10, workers.length)}</p>

        </div>

        <div className="stat-card busy">
          <h4>Busy</h4>
          <p>{workers.filter((w) => w.status === "busy").length}</p>
          
        </div>
      </div>

      {/* TABLE */}
      <div className="table-card">
        <div className="table-header">
          <h4>All Workers</h4>
          <input
            className="search-input"
            placeholder="Search workers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Worker</th>
              <th>Category</th>
              <th>Phone</th>
                  

              <th className="actions-col">Actions</th>
            </tr>
          </thead>

          <tbody>
            {workers
              .filter((w) =>
                w.businessName
                  ?.toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((w) => (
                <tr key={w._id}>
                  <td>{w.businessName}</td>
                  <td>{w.serviceCategory}</td>
                  <td>{w.phone}</td>
                  <td>
                    <span className={`status-pill ${w.status}`}>
                      {w.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="icon-btn"
                      onClick={() => (window.location = `/admin/workers/edit/${w._id}`)}
                    >
                      ✏️
                    </button>
                    <button
                      className="icon-btn danger"
                      onClick={async () => {
                        if (!window.confirm('Delete this worker?')) return;
                        const res = await fetch(`${API_URL}/admin/providers/${w._id}`, {
                          method: 'DELETE',
                          headers: { Authorization: `Bearer ${token}` },
                        });
                        if (!res.ok) {
                          window.alert('Failed to delete worker');
                          return;
                        }
                        // reload
                        load();
                      }}
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
