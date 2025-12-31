import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MyBookings.css';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Default bookings data for investor presentation
    const defaultBookings = [
      {
        _id: 'booking-1',
        providerId: {
          _id: 'featured-1',
          businessName: 'Expert Plumbing Solutions',
          serviceCategory: 'plumbing',
          phone: '+1-555-1001',
          email: 'expert.plumbing@helpmeout.com',
          address: {
            fullAddress: '123 Service Avenue, New York, NY 10001'
          }
        },
        serviceType: 'plumbing',
        description: 'Need urgent pipe repair in kitchen',
        address: '456 My Street, New York, NY 10002',
        scheduledDate: '2024-12-20T10:00:00',
        status: 'accepted',
        contactPhone: '+1-555-9999',
        contactEmail: 'customer@example.com',
        createdAt: '2024-12-15T08:00:00'
      },
      {
        _id: 'booking-2',
        providerId: {
          _id: 'featured-2',
          businessName: 'Premier Construction Group',
          serviceCategory: 'construction',
          phone: '+1-555-1002',
          email: 'premier.construction@helpmeout.com',
          address: {
            fullAddress: '456 Builders Lane, Los Angeles, CA 90001'
          }
        },
        serviceType: 'construction',
        description: 'Home renovation project - kitchen and bathroom',
        address: '789 Home Avenue, Los Angeles, CA 90002',
        scheduledDate: '2024-12-25T09:00:00',
        status: 'pending',
        contactPhone: '+1-555-9999',
        contactEmail: 'customer@example.com',
        createdAt: '2024-12-18T10:00:00'
      },
      {
        _id: 'booking-3',
        providerId: {
          _id: 'featured-3',
          businessName: 'Reliable Driving Services',
          serviceCategory: 'driving',
          phone: '+1-555-1003',
          email: 'reliable.driving@helpmeout.com',
          address: {
            fullAddress: '789 Transport Road, Chicago, IL 60601'
          }
        },
        serviceType: 'driving',
        description: 'Airport pickup service needed',
        address: '321 Airport Road, Chicago, IL 60602',
        scheduledDate: '2024-12-22T14:00:00',
        status: 'in-progress',
        contactPhone: '+1-555-9999',
        contactEmail: 'customer@example.com',
        createdAt: '2024-12-19T12:00:00'
      },
      {
        _id: 'booking-4',
        providerId: {
          _id: 'featured-4',
          businessName: 'Spark Electrical Experts',
          serviceCategory: 'electrical',
          phone: '+1-555-1004',
          email: 'spark.electrical@helpmeout.com',
          address: {
            fullAddress: '321 Power Street, Houston, TX 77001'
          }
        },
        serviceType: 'electrical',
        description: 'Electrical wiring installation for new room',
        address: '654 Electric Avenue, Houston, TX 77002',
        scheduledDate: '2024-12-28T11:00:00',
        status: 'pending',
        contactPhone: '+1-555-9999',
        contactEmail: 'customer@example.com',
        createdAt: '2024-12-20T09:00:00'
      },
      {
        _id: 'booking-5',
        providerId: {
          _id: 'featured-5',
          businessName: 'Elite Cleaning Services',
          serviceCategory: 'cleaning',
          phone: '+1-555-1005',
          email: 'elite.cleaning@helpmeout.com',
          address: {
            fullAddress: '654 Clean Avenue, Phoenix, AZ 85001'
          }
        },
        serviceType: 'cleaning',
        description: 'Deep cleaning service for office',
        address: '987 Office Plaza, Phoenix, AZ 85002',
        scheduledDate: '2024-12-21T08:00:00',
        status: 'completed',
        contactPhone: '+1-555-9999',
        contactEmail: 'customer@example.com',
        createdAt: '2024-12-17T15:00:00'
      }
    ];
    setBookings(defaultBookings);
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      pending: '#fbbf24',
      accepted: '#10b981',
      'in-progress': '#3b82f6',
      completed: '#6b7280',
      cancelled: '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'Pending',
      accepted: 'Accepted',
      'in-progress': 'In Progress',
      completed: 'Completed',
      cancelled: 'Cancelled'
    };
    return labels[status] || status;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      plumbing: '🔧',
      construction: '🏗️',
      driving: '🚗',
      electrical: '⚡',
      cleaning: '🧹',
      painting: '🎨',
      carpentry: '🪚',
      other: '🔨'
    };
    return icons[category] || '👷';
  };

  return (
    <div className="bookings-page">
      <div className="bookings-header">
        <div className="container">
          <h1 className="page-title">My Bookings</h1>
          <p className="page-subtitle">Track all your service requests and bookings</p>
        </div>
      </div>

      <div className="container">
        {bookings.length === 0 ? (
          <div className="no-bookings">
            <div className="no-bookings-icon">📅</div>
            <h2>No Bookings Yet</h2>
            <p>Start booking services to see them here</p>
            <Link to="/providers" className="btn btn-primary">
              Find Services
            </Link>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking._id} className="booking-card">
                <div className="booking-header">
                  <div className="booking-service-info">
                    <div className="service-icon">
                      {getCategoryIcon(booking.serviceType)}
                    </div>
                    <div>
                      <h3 className="booking-service-type">
                        {booking.serviceType.charAt(0).toUpperCase() + booking.serviceType.slice(1)} Service
                      </h3>
                      <p className="booking-provider-name">
                        with {booking.providerId.businessName}
                      </p>
                    </div>
                  </div>
                  <div 
                    className="booking-status"
                    style={{ backgroundColor: getStatusColor(booking.status) + '20', color: getStatusColor(booking.status) }}
                  >
                    {getStatusLabel(booking.status)}
                  </div>
                </div>

                <div className="booking-details">
                  <div className="booking-detail-item">
                    <span className="detail-label">📝 Description:</span>
                    <span className="detail-value">{booking.description}</span>
                  </div>
                  <div className="booking-detail-item">
                    <span className="detail-label">📍 Service Address:</span>
                    <span className="detail-value">{booking.address}</span>
                  </div>
                  <div className="booking-detail-item">
                    <span className="detail-label">📅 Scheduled Date:</span>
                    <span className="detail-value">{formatDate(booking.scheduledDate)}</span>
                  </div>
                  <div className="booking-detail-item">
                    <span className="detail-label">📞 Provider Contact:</span>
                    <span className="detail-value">
                      <a href={`tel:${booking.providerId.phone}`}>{booking.providerId.phone}</a>
                    </span>
                  </div>
                </div>

                <div className="booking-actions">
                  <Link
                    to={`/provider/${booking.providerId._id}`}
                    className="btn btn-secondary"
                  >
                    View Provider
                  </Link>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(booking.providerId.address.fullAddress)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    🗺️ Get Directions
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(booking.providerId.address.fullAddress)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    📍 View Location
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;

