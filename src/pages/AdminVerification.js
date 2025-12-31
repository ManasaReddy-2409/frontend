import React, { useEffect, useState } from "react";
import "./AdminVerification.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

export default function AdminVerification() {
  const [workers, setWorkers] = useState([]);
  const [stats, setStats] = useState({ pending: 0, approved: 0, rejected: 0 });
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("adminToken");

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `${API_URL}/admin/verification?page=${page}&status=${status}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server error: ${res.status} ${text}`);
      }
      const data = await res.json();
      setWorkers(Array.isArray(data.workers) ? data.workers : []);
      setStats(data.stats || { pending: 0, approved: 0, rejected: 0 });
      setPages(data.pages || 1);
    } catch (err) {
      console.error("Failed to load verification data:", err);
      setError(err.message || "Failed to load data");
      setWorkers([]);
      setStats({ pending: 0, approved: 0, rejected: 0 });
      setPages(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [page, status]);

  const action = async (id, actionType) => {
    try {
      const res = await fetch(`${API_URL}/admin/verification/${id}/action`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ action: actionType }),
      });
      if (!res.ok) throw new Error(`Action failed: ${res.status}`);
      load();
    } catch (err) {
      console.error("Action error:", err);
      setError(err.message || "Action failed");
    }
  };

  return (
    <div className="admin-page">
      {/* HEADER */}
      <div className="verification-header">
        <div>
          <h2>Worker Verification</h2>
          <p>Review and approve new worker submissions</p>
        </div>

        <select onChange={e => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* STATS */}
      <div className="stats-row">
        <div className="stat-card pending">Pending Review {stats.pending}</div>
        <div className="stat-card approved">Approved Today {stats.approved}</div>
        <div className="stat-card rejected">Rejected {stats.rejected}</div>
      </div>

      {/* TABLE */}
      <div className="table-card">
        {loading ? (
          <div>Loading verification data…</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : (
          <table className="admin-table">
          <thead>
            <tr>
              <th>Worker</th>
              <th>Phone</th>
              <th>Category</th>
              <th>Submitted Details</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {workers.map((w = {}) => (
              <tr key={w._id || Math.random()} className={w.status || ""}>
                <td>
                  <div className="user-cell">
                    <div className="avatar">{(w.name && w.name[0]) || "?"}</div>
                    {w.name || "Unknown"}
                  </div>
                </td>
                <td>{w.phone || "-"}</td>
                <td>
                  <span className={`pill ${w.category || ""}`}>
                    {w.category || "-"}
                  </span>
                </td>
                <td>
                  {(w.experience || "-") + " yrs · " + (w.serviceRadius || "-") + " km"}
                </td>
                <td>
                  <span className={`status-pill ${w.status || ""}`}>
                    {w.status || "-"}
                  </span>
                </td>
                <td>
                  {w.status === "pending" ? (
                    <>
                      <button className="approve" onClick={() => action(w._id, "approved")}>✓ Approve</button>
                      <button className="reject" onClick={() => action(w._id, "rejected")}>✕ Reject</button>
                    </>
                  ) : (
                    <button className="view">View</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        )}

        {/* PAGINATION */}
        <div className="table-footer">
          <span>Page {page} of {pages}</span>
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
            <button disabled={page === pages} onClick={() => setPage(p => p + 1)}>›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
