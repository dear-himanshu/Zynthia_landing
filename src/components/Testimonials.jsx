// src/components/Testimonials.js
import React, { useState, useEffect } from 'react';
import { Box, Container, Typography } from '@mui/material';

const testimonialsData = [
  {
    id: 1,
    content: "Zynthia cut our administrative work by 70% and helped our sales team close deals 40% faster. The automation for client follow-ups alone has been a game-changer for our real estate agency.",
    author: "Sarah Johnson",
    position: "CEO, Prime Realty Group",
    avatarColor: "#3B36E9"
  },
  {
    id: 2,
    content: "As a sales manager, Zynthia has transformed how we track leads and automate communications. Our team's productivity has doubled since implementation.",
    author: "Michael Chen",
    position: "Sales Director, TechCorp Solutions",
    avatarColor: "#3B36E9"
  },
  {
    id: 3,
    content: "The real estate automation tools saved us countless hours on paperwork and client management. Zynthia paid for itself within the first month!",
    author: "Jessica Williams",
    position: "Broker, Elite Properties",
    avatarColor: "#3B36E9"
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
    <Box
      id="testimonials"
      sx={{
        py: '100px',
        backgroundColor: 'var(--white)'
      }}
    >
      <Container>
        <Box textAlign="center" mb="60px">
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, mb: 2, color: 'var(--text-dark)' }}
          >
            Trusted by Industry Leaders
          </Typography>
          <Typography sx={{ color: 'var(--text-light)' }}>
            See how Zynthia has transformed businesses like yours
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          {/* Testimonial Card */}
          <Box
            sx={{
              backgroundColor: 'var(--secondary)',
              borderRadius: '20px',
              padding: '60px 50px',
              mb: '40px',
              boxShadow: 'var(--shadow)',
              position: 'relative',
              '@media (max-width:768px)': {
                padding: '40px 30px'
              }
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: 30,
                left: 50,
                fontSize: '3rem',
                color: '#3B36E9',
                opacity: 0.1
              }}
            >
              <i className="fas fa-quote-left"></i>
            </Box>

            <Typography
              sx={{
                fontSize: '1.2rem',
                fontStyle: 'italic',
                mb: '30px',
                color: 'var(--text-dark)',
                lineHeight: 1.8
              }}
            >
              {testimonialsData[currentTestimonial].content}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: '20px',
                  color: 'white',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  backgroundColor:
                    testimonialsData[currentTestimonial].avatarColor
                }}
              >
                {testimonialsData[currentTestimonial].author.charAt(0)}
              </Box>

              <Box>
                <Typography sx={{ fontSize: '1.2rem', mb: '5px' }}>
                  {testimonialsData[currentTestimonial].author}
                </Typography>
                <Typography
                  sx={{ color: 'var(--text-light)', fontSize: '0.9rem' }}
                >
                  {testimonialsData[currentTestimonial].position}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Navigation dots */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: '10px',
              mb: '50px'
            }}
          >
            {testimonialsData.map((t, index) => (
              <Box
                key={t.id}
                onClick={() => handleTestimonialClick(index)}
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor:
                    index === currentTestimonial ? '#3B36E9' : '#ddd',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  transform:
                    index === currentTestimonial ? 'scale(1.2)' : 'scale(1)',
                  '&:hover': {
                    backgroundColor: '#3B36E9'
                  }
                }}
              />
            ))}
          </Box>

          {/* Company logos */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '40px',
              flexWrap: 'wrap',
              '@media (max-width:768px)': {
                gap: '20px'
              }
            }}
          >
            {['REALTY', 'PROPS', 'SALESPRO', 'HOUSE', 'LEADGEN'].map((logo) => (
              <Box
                key={logo}
                sx={{
                  padding: '15px 25px',
                  background: 'var(--light-bg)',
                  borderRadius: '10px',
                  color: 'var(--text-light)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  '@media (max-width:768px)': {
                    padding: '10px 15px'
                  },
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 'var(--shadow)'
                  }
                }}
              >
                {logo}
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Testimonials;