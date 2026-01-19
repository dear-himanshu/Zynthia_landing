// src/components/Hero.js
import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  const handleGetStarted = () => {
    // In a real app, this would navigate to signup
    alert('Starting your free trial! Redirecting to signup...');
  };

  const handleDemo = () => {
    // In a real app, this would open a demo scheduling modal
    alert('Opening demo scheduler...');
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Automate Your <span className="highlight">Sales & Real Estate</span> Workflows</h1>
            <p>Zynthia streamlines your business processes, automates repetitive tasks, and boosts productivity with intelligent workflow automation designed for sales teams and real estate professionals.</p>
            <div className="hero-buttons">
              <button className="cta-button" onClick={handleGetStarted}>Start Free Trial</button>
              <button className="secondary-button" onClick={handleDemo}>Schedule a Demo</button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <h3>2,500+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat">
                <h3>40%</h3>
                <p>Faster Deals</p>
              </div>
              <div className="stat">
                <h3>70%</h3>
                <p>Time Saved</p>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="dashboard-preview">
              <div className="dashboard-header">
                <div className="dashboard-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="dashboard-content">
                <div className="dashboard-widget widget-1">
                  <h4>Sales Pipeline</h4>
                  <div className="pipeline-bar"></div>
                  <div className="pipeline-bar"></div>
                  <div className="pipeline-bar"></div>
                </div>
                <div className="dashboard-widget widget-2">
                  <h4>Automation Stats</h4>
                  <div className="stats-circle"></div>
                </div>
                <div className="dashboard-widget widget-3">
                  <h4>Recent Activities</h4>
                  <div className="activity-item"></div>
                  <div className="activity-item"></div>
                  <div className="activity-item"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;