import React, { useEffect, useState } from "react";
import "./AdminUsers.css";

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    fetch(`${API_URL}/admin/users?page=${page}&limit=6`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setUsers(data.users);
        setPages(data.pages);
      });
  }, [page, token]);

  const exportUsers = () => {
    // fetch CSV with Authorization header and trigger download
    fetch(`${API_URL}/admin/users/export`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Export failed');
        return res.blob();
      })
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'users.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
      })
      .catch(() => {
        setMessage({ type: 'error', text: 'Failed to export users' });
        setTimeout(() => setMessage(null), 3000);
      });
  };

  const editUser = async (user) => {
    const name = window.prompt('Name', user.name) || user.name;
    const phone = window.prompt('Phone', user.phone) || user.phone;
    if (!name.trim()) {
      setMessage({ type: 'error', text: 'Name cannot be empty' });
      setTimeout(() => setMessage(null), 3000);
      return;
    }
    if (!/^[0-9()+\-\s]+$/.test(phone)) {
      setMessage({ type: 'error', text: 'Invalid phone' });
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/admin/users/${user._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim() }),
      });
      if (!res.ok) throw new Error('Update failed');
      const updated = await res.json();
      setUsers(users.map(u => u._id === user._id ? updated.user || {...u, name: name.trim(), phone: phone.trim()} : u));
      setMessage({ type: 'success', text: 'User updated' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Update failed' });
    }
    setTimeout(() => setMessage(null), 3000);
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete user?')) return;
    try {
      const res = await fetch(`${API_URL}/admin/users/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Delete failed');
      setUsers(users.filter(u => u._id !== id));
      setMessage({ type: 'success', text: 'User deleted' });
    } catch (err) {
      setMessage({ type: 'error', text: 'Delete failed' });
    }
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div className="admin-page">
      <div className="users-header">
        <div>
          <h2>Users Management</h2>
          <p>View and manage registered users</p>
        </div>
        <button className="primary-btn" onClick={exportUsers}>
          ⬇ Export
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
              window.location = "/login";
            }}
          >
            Logout
          </button>
        </div>
      <div className="table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Phone</th>
           
              <th>Registered</th>
            
              
            </tr>
          </thead>

          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td>
                  <div className="user-cell">
                    <div className="avatar">
                      {u.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="user-name">{u.name}</div>
                      <div className="user-email">{u.email || "-"}</div>
                    </div>
                  </div>
                </td>
                <td>{u.phone}</td>
                
                <td>{new Date(u.createdAt).toDateString()}</td>
                <td>
                  <span className={`status-pill ${u.status}`}>
                    {u.status}
                  </span>
                </td>
                  <td>
                    <button className="icon-btn" onClick={() => editUser(u)}>✏️</button>
                    <button className="icon-btn danger" onClick={() => deleteUser(u._id)}>🗑</button>
                  </td>
              </tr>
            ))}
          </tbody>
        </table>

          {message && <div className={`admin-message ${message.type}`}>{message.text}</div>}

        <div className="table-footer">
          <span>Page {page} of {pages}</span>
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>
              ◀
            </button>
            <button disabled={page === pages} onClick={() => setPage(p => p + 1)}>
              ▶
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
