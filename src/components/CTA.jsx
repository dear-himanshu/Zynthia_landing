// src/components/CTA.js
import React, { useState } from 'react';
import '../styles/CTA.css';

const CTA = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // In a real app, this would connect to your backend
      console.log('Email submitted:', email);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleGetStarted = () => {
    // In a real app, this would navigate to signup
    alert('Starting your free trial! You will be redirected to signup.');
  };

  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to Transform Your Workflow?</h2>
          <p>Join thousands of sales and real estate professionals who have automated their workflows with Zynthia. Start your free 14-day trial today.</p>
          
          <div className="cta-buttons">
            <button className="cta-button" onClick={handleGetStarted}>Get Started Now</button>
            <span className="cta-note">No credit card required</span>
          </div>
          
          <div className="cta-form">
            <h4>Or schedule a personalized demo</h4>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Enter your work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="form-button">
                  {submitted ? '✓' : 'Schedule Demo'}
                </button>
              </div>
              {submitted && (
                <div className="success-message">
                  Thank you! We'll contact you shortly to schedule your demo.
                </div>
              )}
            </form>
          </div>
          
          <div className="cta-features">
            <div className="feature">
              <i className="fas fa-check-circle"></i>
              <span>Free 14-day trial</span>
            </div>
            <div className="feature">
              <i className="fas fa-check-circle"></i>
              <span>No setup fees</span>
            </div>
            <div className="feature">
              <i className="fas fa-check-circle"></i>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;