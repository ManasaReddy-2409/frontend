import React from 'react';
import { Link } from 'react-router-dom';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <h1 className="about-title">About HelpMeOut</h1>
          <p className="about-subtitle">Connecting People with Trusted Service Providers</p>
        </div>
      </div>

      <div className="container">
        <section className="about-section">
          <div className="about-content">
            <h2 className="section-heading">Our Mission</h2>
            <p className="section-text">
              At HelpMeOut, we believe that finding reliable service providers shouldn't be a challenge. 
              Our mission is to create a seamless platform that connects customers with skilled professionals 
              in their local area, making it easier than ever to get quality work done.
            </p>
            <p className="section-text">
              Whether you need a plumber, electrician, construction worker, driver, or any other service provider, 
              we've got you covered. Our platform ensures that every provider is verified, rated, and ready to 
              deliver exceptional service.
            </p>
          </div>
        </section>

        <section className="about-section">
          <h2 className="section-heading">Why Choose HelpMeOut?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✓</div>
              <h3>Verified Providers</h3>
              <p>All service providers are verified and background-checked for your peace of mind.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Rated & Reviewed</h3>
              <p>Read real reviews and ratings from previous customers to make informed decisions.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📍</div>
              <h3>Local Professionals</h3>
              <p>Find service providers in your area for quick response times and local expertise.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Transparent Pricing</h3>
              <p>See hourly rates upfront with no hidden fees or surprises.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Easy Booking</h3>
              <p>Book services in just a few clicks with our simple and intuitive platform.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🗺️</div>
              <h3>Route Navigation</h3>
              <p>Get directions directly to your service provider's location with integrated maps.</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2 className="section-heading">How It Works</h2>
          <div className="steps-container">
            <div className="step-item">
              <div className="step-number-large">1</div>
              <div className="step-content">
                <h3>Search & Browse</h3>
                <p>Search for service providers by category, location, or specific needs. Browse through profiles, ratings, and reviews.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number-large">2</div>
              <div className="step-content">
                <h3>Choose Your Provider</h3>
                <p>Compare providers based on experience, ratings, pricing, and availability. Select the one that best fits your needs.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number-large">3</div>
              <div className="step-content">
                <h3>Book & Connect</h3>
                <p>Book your service, provide details about the job, and connect directly with your chosen provider.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number-large">4</div>
              <div className="step-content">
                <h3>Get It Done</h3>
                <p>Your provider arrives on time, completes the work professionally, and you can leave a review to help others.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section stats-section">
          <h2 className="section-heading">Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Active Providers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">50,000+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">100,000+</div>
              <div className="stat-label">Services Completed</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4.8/5</div>
              <div className="stat-label">Average Rating</div>
            </div>
          </div>
        </section>

        <section className="about-section cta-section">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-text">Join thousands of satisfied customers and trusted service providers</p>
            <div className="cta-buttons">
              <Link to="/providers" className="btn btn-primary btn-large">
                Find Services
              </Link>
              <Link to="/register" className="btn btn-secondary btn-large">
                Become a Provider
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;









