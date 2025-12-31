import React, { useEffect, useState } from "react";
import "./AdminSettings.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

export default function AdminSettings() {
  const [settings, setSettings] = useState({});
  const token = localStorage.getItem("adminToken");

  useEffect(() => {
    fetch(`${API_URL}/admin/settings`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setSettings);
  }, []);

  const save = async () => {
    await fetch(`${API_URL}/admin/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(settings)
    });
    alert("Settings saved");
  };

  return (
    <div className="admin-page">
      <h2>Application Settings</h2>

      <div className="settings-grid">
        <div className="settings-card">
          <h4>OTP Settings</h4>
          <label>
            <input
              type="checkbox"
              checked={settings.otpEnabled}
              onChange={e =>
                setSettings({ ...settings, otpEnabled: e.target.checked })
              }
            />
            Enable OTP
          </label>
        </div>

        <div className="settings-card">
          <h4>Service Radius</h4>
          <input
            value={settings.minRadius}
            onChange={e => setSettings({ ...settings, minRadius: e.target.value })}
            placeholder="Min Radius"
          />
          <input
            value={settings.maxRadius}
            onChange={e => setSettings({ ...settings, maxRadius: e.target.value })}
            placeholder="Max Radius"
          />
        </div>
      </div>

      <div className="form-actions">
        <button className="secondary-btn">Cancel</button>
        <button className="primary-btn" onClick={save}>
          Save Changes
        </button>
      </div>
    </div>
  );
}
