// src/components/Testimonials.js
import React, { useState, useEffect } from 'react';
import '../styles/Testimonials.css';

const testimonialsData = [
  {
    id: 1,
    content: "Zynthia cut our administrative work by 70% and helped our sales team close deals 40% faster. The automation for client follow-ups alone has been a game-changer for our real estate agency.",
    author: "Sarah Johnson",
    position: "CEO, Prime Realty Group",
    avatarColor: "#ff6b6b"
  },
  {
    id: 2,
    content: "As a sales manager, Zynthia has transformed how we track leads and automate communications. Our team's productivity has doubled since implementation.",
    author: "Michael Chen",
    position: "Sales Director, TechCorp Solutions",
    avatarColor: "#3a36e9"
  },
  {
    id: 3,
    content: "The real estate automation tools saved us countless hours on paperwork and client management. Zynthia paid for itself within the first month!",
    author: "Jessica Williams",
    position: "Broker, Elite Properties",
    avatarColor: "#36e9a3"
  }
];

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonialsData.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleTestimonialClick = (index) => {
    setCurrentTestimonial(index);
    setIsAutoPlaying(false);
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-title">
          <h2>Trusted by Industry Leaders</h2>
          <p>See how Zynthia has transformed businesses like yours</p>
        </div>
        
        <div className="testimonial-slider">
          <div className="testimonial-content">
            <div className="quote-icon">
              <i className="fas fa-quote-left"></i>
            </div>
            <p className="testimonial-text">{testimonialsData[currentTestimonial].content}</p>
            <div className="testimonial-author">
              <div 
                className="author-avatar"
                style={{ backgroundColor: testimonialsData[currentTestimonial].avatarColor }}
              >
                {testimonialsData[currentTestimonial].author.charAt(0)}
              </div>
              <div className="author-info">
                <h4>{testimonialsData[currentTestimonial].author}</h4>
                <p>{testimonialsData[currentTestimonial].position}</p>
              </div>
            </div>
          </div>
          
          <div className="testimonial-nav">
            {testimonialsData.map((testimonial, index) => (
              <button
                key={testimonial.id}
                className={`nav-dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => handleTestimonialClick(index)}
              />
            ))}
          </div>
          
          <div className="company-logos">
            <div className="logo-item">
              <span>REALTY</span>
            </div>
            <div className="logo-item">
              <span>PROPS</span>
            </div>
            <div className="logo-item">
              <span>SALESPRO</span>
            </div>
            <div className="logo-item">
              <span>HOUSE</span>
            </div>
            <div className="logo-item">
              <span>LEADGEN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;