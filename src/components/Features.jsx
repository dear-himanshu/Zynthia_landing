// src/components/Features.js
import React from 'react';
import '../styles/Features.css';

const featuresData = [
  {
    id: 1,
    icon: 'fas fa-bolt',
    title: 'Smart Automation',
    description: 'Create custom automated workflows that trigger based on specific events, saving you hours of manual work.',
    color: '#ff6b6b'
  },
  {
    id: 2,
    icon: 'fas fa-chart-line',
    title: 'Sales Pipeline Management',
    description: 'Visualize and track your sales pipeline with real-time analytics and predictive forecasting.',
    color: '#3a36e9'
  },
  {
    id: 3,
    icon: 'fas fa-home',
    title: 'Real Estate Tools',
    description: 'Specialized automation for property listings, client communications, and transaction management.',
    color: '#36e9a3'
  },
  {
    id: 4,
    icon: 'fas fa-envelope',
    title: 'Automated Communications',
    description: 'Send personalized emails, SMS, and follow-ups automatically based on customer behavior.',
    color: '#e936b9'
  },
  {
    id: 5,
    icon: 'fas fa-tasks',
    title: 'Task Management',
    description: 'Assign, track, and automate tasks across your team with intelligent prioritization.',
    color: '#36d4e9'
  },
  {
    id: 6,
    icon: 'fas fa-plug',
    title: 'Third-Party Integrations',
    description: 'Connect Zynthia with your favorite tools like CRM, email platforms, and calendar apps.',
    color: '#e9a336'
  }
];

const Features = () => {
  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-title">
          <h2>Powerful Features</h2>
          <p>Zynthia offers a comprehensive set of tools to automate and optimize your business workflows</p>
        </div>
        <div className="features-grid">
          {featuresData.map(feature => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon" style={{ backgroundColor: `${feature.color}15`, color: feature.color }}>
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <a href="#" className="feature-link">Learn more →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;