// src/components/HowItWorks.js
import React, { useState } from 'react';
import '../styles/HowItWorks.css';

const stepsData = [
  {
    id: 1,
    number: '01',
    title: 'Connect Your Tools',
    description: 'Integrate Zynthia with your existing CRM, email, calendar, and other business applications.',
    icon: 'fas fa-plug'
  },
  {
    id: 2,
    number: '02',
    title: 'Design Workflows',
    description: 'Use our visual workflow builder to create automation rules tailored to your business processes.',
    icon: 'fas fa-sitemap'
  },
  {
    id: 3,
    number: '03',
    title: 'Automate & Optimize',
    description: 'Let Zynthia handle repetitive tasks while you focus on closing deals and growing your business.',
    icon: 'fas fa-rocket'
  }
];

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <div className="section-title">
          <h2>How Zynthia Works</h2>
          <p>Get started with Zynthia in just a few simple steps</p>
        </div>
        
        <div className="steps-container">
          <div className="steps">
            {stepsData.map(step => (
              <div 
                key={step.id} 
                className={`step ${activeStep === step.id ? 'active' : ''}`}
                onMouseEnter={() => setActiveStep(step.id)}
              >
                <div className="step-number">{step.number}</div>
                <div className="step-icon">
                  <i className={step.icon}></i>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="step-indicator" onClick={() => setActiveStep(step.id)}>
                  {activeStep === step.id ? '●' : '○'}
                </div>
              </div>
            ))}
          </div>
          
          <div className="workflow-visual">
            <div className="visual-step step-1">
              <div className="visual-icon">
                <i className="fas fa-plug"></i>
              </div>
              <h4>Connect</h4>
            </div>
            <div className="visual-arrow">
              <i className="fas fa-arrow-right"></i>
            </div>
            <div className="visual-step step-2">
              <div className="visual-icon">
                <i className="fas fa-sitemap"></i>
              </div>
              <h4>Design</h4>
            </div>
            <div className="visual-arrow">
              <i className="fas fa-arrow-right"></i>
            </div>
            <div className="visual-step step-3">
              <div className="visual-icon">
                <i className="fas fa-rocket"></i>
              </div>
              <h4>Automate</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;