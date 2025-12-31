import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Home.css";
import BottomNav from "../components/BottomNav";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:6001/api";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API_URL}/services/categories`);
      // Merge backend categories with a small default set so UI always shows core categories first
      const fetched = Array.isArray(res.data) ? res.data : (res.data && res.data.categories) ? res.data.categories : [];

      const DEFAULTS = [
        { id: 'electrical', name: 'Electrical', icon: '⚡', count: 3 },
        { id: 'plumbing', name: 'Plumbing', icon: '🔧', count: 3 },
        { id: 'carpentry', name: 'Carpentry', icon: '🪚', count: 2 },
        { id: 'cleaning', name: 'Cleaning', icon: '🧹', count: 2 },
        { id: 'painting', name: 'Painting', icon: '🎨', count: 2 },
        { id: 'construction', name: 'Construction', icon: '🏗', count: 2 }
      ];

      // normalize fetched categories into consistent shape
      const norm = fetched.map((c) => {
        const name = c.name || c;
        const key = (c.id || c._id || name || '').toString().toLowerCase();
        return {
          id: key,
          _id: c._id,
          name: name,
          icon: c.icon || undefined,
          count: c.workersCount || c.count || 0
        };
      });

      // merge defaults and fetched, defaults first, avoid duplicates by id/name
      const map = new Map();
      DEFAULTS.forEach(d => map.set((d.id || d.name).toString().toLowerCase(), d));
      norm.forEach(n => {
        const k = (n.id || n.name).toString().toLowerCase();
        if (map.has(k)) {
          // merge counts/icons if provided by backend
          const prev = map.get(k);
          map.set(k, { ...prev, ...(n.icon ? { icon: n.icon } : {}), ...(n.count ? { count: n.count } : {}) });
        } else {
          map.set(k, n);
        }
      });

      setCategories(Array.from(map.values()));
    } catch {
      setCategories([
        { id: "electrician", name: "electrical", icon: "⚡", count: 3 },
        { id: "plumber", name: "plumbing", icon: "🔧", count: 4 },
        { id: "carpenter", name: "driving", icon: "🚗", count: 5 },
        { id: "cleaner", name: "cleaning", icon: "🧹", count: 6 },
        { id: "painter", name: "painting", icon: "🎨", count: 7 },
        { id: "construction", name: "construction", icon: "🏗", count: 8 }
      ]);
    }
  };

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userName = user.name?.split(" ")[0] || "Sarah";

  return (
    <div className="home">
      {/* HEADER */}
      <header className="home-header">
        <div className="header-top">
          <div>
            <h2 className="hello">Hello,</h2>
            <h2 className="username">{userName}</h2>
          </div>
          
        </div>

        
      </header>

      {/* CATEGORIES */}
      <section className="categories">
        <div className="categories-head">
          <h3>Categories</h3>
          <Link to="/providers">See All</Link>
        </div>

        <div className="categories-grid">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => navigate(`/providers?category=${encodeURIComponent((cat.name||cat.id).toString().toLowerCase())}&serviceCategory=${encodeURIComponent(cat.name||cat.id)}`)}
            >
              <div className="cat-icon">{cat.icon}</div>
              <p className="cat-name">{cat.name}</p>
              <span className="cat-count">{cat.count} available</span>
            </div>
          ))}
        </div>
      </section>

      <BottomNav />
    </div>
  );
};

export default Home;
