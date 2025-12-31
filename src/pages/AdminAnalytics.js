import React, { useEffect, useState } from "react";
import "./AdminAnalytics.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

export default function AdminAnalytics() {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    let canceled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_URL}/admin/analytics`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(`Server ${res.status}: ${txt}`);
        }
        const json = await res.json();
        if (!canceled) setData(json || {});
      } catch (err) {
        console.error("Analytics fetch error:", err);
        if (!canceled) setError(err.message || "Failed to load analytics");
      } finally {
        if (!canceled) setLoading(false);
      }
    };
    load();
    return () => { canceled = true; };
  }, [token]);

  return (
    <div className="admin-page">
      <h2>Reports & Analytics</h2>
      <p>Platform insights and performance metrics</p>

      {loading ? (
        <div>Loading analytics…</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <>
          <div className="stats-row">
            <div className="stat-card">Total Users<br /><b>{data.users ?? 0}</b></div>
            <div className="stat-card">Total Workers<br /><b>{data.workers ?? 0}</b></div>
            <div className="stat-card">Active Categories<br /><b>{data.categories ?? 0}</b></div>
            <div className="stat-card">Locations Covered<br /><b>{data.locations ?? 0}</b></div>
          </div>

          <div className="analytics-grid">
            <div className="analytics-card">
              <h4>Worker Status</h4>
              <p>Active: {data.activeWorkers ?? 0}</p>
              <p>Busy: {data.busyWorkers ?? 0}</p>
            </div>

            <div className="analytics-card">
              <h4>Category Distribution</h4>
              {(data.categoryStats || []).map(c => (
                <div key={c.name || Math.random()}>
                  {c.name || "-"} – {c.count ?? 0}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
