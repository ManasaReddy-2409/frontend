import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
// Navbar removed per user request
import Home from './pages/Home';
import Providers from './pages/Providers';
import ProviderDetail from './pages/ProviderDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Booking from './pages/Booking';
import MyBookings from './pages/MyBookings';
import AboutUs from './pages/AboutUs';
import EnableLocation from './pages/EnableLocation';
import LocationSet from './pages/LocationSet';
import Splash from './pages/Splash';
import Otp from './pages/Otp';
import Profile from './pages/Profile';
import WorkerSplash from './pages/WorkerSplash';
import WorkerLogin from './pages/WorkerLogin';
import WorkerOtp from './pages/WorkerOtp';
import WorkerRegister from './pages/WorkerRegister';
import WorkerStatus from './pages/WorkerStatus';
import History from './pages/History';
import EmptyState from './pages/EmptyState';
import WorkerProfileEdit from './pages/WorkerProfileEdit';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminWorkers from './pages/AdminWorkers';
import AdminCategories from './pages/AdminCategories';
import AddCategory from "./pages/AddCategory";
import AddWorker from './pages/AddWorker';
import EditWorker from './pages/EditWorker';
import AdminUsers  from './pages/AdminUsers';
import AdminVerification from "./pages/AdminVerification";
import AdminAnalytics from "./pages/AdminAnalytics";
import AdminSettings from "./pages/AdminSettings"; 

function AppContent() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/home" element={<Home />} />
        <Route path="/providers" element={<Providers />} />
        <Route path="/provider/:id" element={<ProviderDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/otp" element={<Otp />} />
        <Route path="/booking/:providerId" element={<Booking />} />
        <Route path="/bookings" element={<MyBookings />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/enable-location" element={<EnableLocation />} />
        <Route path="/location-set" element={<LocationSet />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/history" element={<History />} />
        <Route path="/empty-state" element={<EmptyState />} />
        <Route path="/worker" element={<WorkerSplash />} />
        <Route path="/worker/login" element={<WorkerLogin />} />
        <Route path="/worker/otp" element={<WorkerOtp />} />
        <Route path="/worker/register" element={<WorkerRegister />} />
        <Route path="/worker/status" element={<WorkerStatus />} />
        <Route path="/worker/profile/edit" element={<WorkerProfileEdit />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/workers" element={<AdminWorkers />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/categories/add" element={<AddCategory />} />
        <Route path="/admin/workers/add" element={<AddWorker />} />     
        <Route path="/admin/workers/edit/:id" element={<EditWorker />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/verification" element={<AdminVerification />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
<Route path="/admin/settings" element={<AdminSettings />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

