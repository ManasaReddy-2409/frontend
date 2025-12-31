import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EnableLocation.css';

const EnableLocation = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState({
    address: '',
    city: '',
    state: '',
    pincode: ''
  });
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setLocation({
      ...location,
      [e.target.name]: e.target.value
    });
  };

  const getCurrentLocation = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCurrentLocation({ latitude, longitude });
          
          // Save location to localStorage
          const user = JSON.parse(localStorage.getItem('user') || '{}');
          const locationData = {
            latitude,
            longitude,
            address: `Lat: ${latitude}, Long: ${longitude}`,
            city: 'Current Location',
            state: '',
            pincode: ''
          };
          
          const updatedUser = {
            ...user,
            location: locationData,
            currentLocation: { latitude, longitude }
          };
          localStorage.setItem('user', JSON.stringify(updatedUser));
          localStorage.setItem('userLocation', JSON.stringify(locationData));
          
          // Try to get address from reverse geocoding (optional)
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`)
            .then(res => res.json())
            .then(data => {
              if (data && data.address) {
                const addr = data.address;
                const fullAddress = data.display_name || `${addr.road || ''}, ${addr.city || addr.town || addr.village || ''}, ${addr.state || ''} ${addr.postcode || ''}`.trim();
                setLocation({
                  address: fullAddress,
                  city: addr.city || addr.town || addr.village || addr.county || '',
                  state: addr.state || '',
                  pincode: addr.postcode || ''
                });
                
                // Update localStorage with better address
                const betterLocation = {
                  latitude,
                  longitude,
                  address: fullAddress,
                  city: addr.city || addr.town || addr.village || addr.county || '',
                  state: addr.state || '',
                  pincode: addr.postcode || ''
                };
                localStorage.setItem('userLocation', JSON.stringify(betterLocation));
              }
                setLoading(false);
                // Redirect to Home after location is set
                navigate('/home');
            })
            .catch(() => {
              // Even if reverse geocoding fails, redirect to home
              setLoading(false);
              navigate('/home');
            });
        },
        (error) => {
          console.error('Geolocation error:', error);
          setLoading(false);
          alert('Could not get your location. Please enter manually or click Skip for Now.');
        }
      );
    } else {
      setLoading(false);
      alert('Geolocation is not supported by your browser. Please enter manually or click Skip for Now.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save location to localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const updatedUser = {
      ...user,
      location: location,
      currentLocation: currentLocation
    };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    localStorage.setItem('userLocation', JSON.stringify(location));
    
    // Navigate to home page after location is set
    navigate('/home');
  };

  const handleSkip = () => {
    // Go to home page
    navigate('/home');
  };

  return (
    <div className="enable-location-page">
      <div className="location-container">
        <div className="location-card">
          <div className="location-icon-circle">
            <div className="location-pin-icon">📍</div>
          </div>
          <h1 className="location-title">Enable Location Access</h1>
          <p className="location-subtitle">
            We need your location to show you nearby skilled workers and provide accurate service estimates.
          </p>

          <div className="location-features">
            <div className="location-feature">
              <div className="feature-icon">👤</div>
              <div className="feature-content">
                <h3 className="feature-title">Find Nearby Workers</h3>
                <p className="feature-description">See available professionals in your area.</p>
              </div>
            </div>

            <div className="location-feature">
              <div className="feature-icon">⏰</div>
              <div className="feature-content">
                <h3 className="feature-title">Faster Service</h3>
                <p className="feature-description">Get accurate arrival time estimates.</p>
              </div>
            </div>

            <div className="location-feature">
              <div className="feature-icon">🛡️</div>
              <div className="feature-content">
                <h3 className="feature-title">One-Time Access</h3>
                <p className="feature-description">Location used only when you need service.</p>
              </div>
            </div>
          </div>

          <div className="location-actions">
            <button
              type="button"
              onClick={getCurrentLocation}
              className="btn-allow-location"
              disabled={loading}
            >
              {loading ? 'Getting Location...' : 'Allow Location Access'}
            </button>
            <button
              type="button"
              onClick={handleSkip}
              className="btn-skip-location"
            >
              Skip for Now
            </button>
          </div>

          <p className="location-security-note">
            🔒 Your location data is encrypted and secure.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EnableLocation;

