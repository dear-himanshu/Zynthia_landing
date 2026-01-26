// src/components/CTA.js
import React, { useState } from 'react';
import { Box, Container, Typography, Button, TextField } from '@mui/material';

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
    <Box
      sx={{
        py: '100px',
        backgroundColor: '#3B36E9',
        color: 'white',
        textAlign: 'center'
      }}
    >
      <Container>
        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
          <Typography
            sx={{
              fontSize: '2.5rem',
              mb: '1rem',
              color: 'white',
              '@media (max-width:768px)': {
                fontSize: '2rem'
              }
            }}
          >
            Ready to Transform Your Workflow?
          </Typography>

          <Typography
            sx={{
              fontSize: '1.2rem',
              opacity: 0.9,
              mb: '40px',
              lineHeight: 1.6
            }}
          >
            Join thousands of sales and real estate professionals who have automated
            their workflows with Zynthia. Start your free 14-day trial today.
          </Typography>

          {/* CTA button */}
          <Box sx={{ mb: '50px' }}>
            <Button
              onClick={handleGetStarted}
              sx={{
                backgroundColor: 'var(--primary)',
                color: 'white',
                fontSize: '1.1rem',
                px: '35px',
                py: '15px',
                borderRadius: '30px',
                mb: '15px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'var(--secondary)',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
                }
              }}
            >
              Get Started Now
            </Button>

            <Typography sx={{ fontSize: '0.9rem', opacity: 0.8 }}>
              No credit card required
            </Typography>
          </Box>

          {/* Demo form */}
          {/* <Box
            sx={{
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '18px',
              p: '32px',
              mb: '40px',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.25)'
            }}
          >
            <Typography sx={{ mb: '20px', fontSize: '1.2rem' }}>
              Or schedule a personalized demo
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                display: 'flex',
                gap: '10px',
                maxWidth: 500,
                mx: 'auto',
                mb: '15px',
                '@media (max-width:768px)': {
                  flexDirection: 'column'
                }
              }}
            >
              <Box
                component="input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email"
                sx={{
                  flex: 1,
                  px: '22px',
                  py: '15px',
                  border: '1px solid rgba(255,255,255,0.4)',
                  borderRadius: '50px',
                  fontSize: '1rem',
                  outline: 'none',
                  backgroundColor: 'white',
                  color: '#1a1a1a',
                  '&::placeholder': {
                    color: '#888'
                  }
                }}
              />

              <Button
                type="submit"
                sx={{
                  backgroundColor: '#ff5252',
                  color: 'white',
                  px: '32px',
                  py: '15px',
                  borderRadius: '50px',
                  fontWeight: 600,
                  minWidth: 160,
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    backgroundColor: '#ff3b3b',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                {submitted ? '✓' : 'Schedule Demo'}
              </Button>
            </Box>

            {submitted && (
              <Box
                sx={{
                  background: 'rgba(255,255,255,0.2)',
                  p: '10px',
                  borderRadius: '5px',
                  fontSize: '0.9rem'
                }}
              >
                Thank you! We'll contact you shortly to schedule your demo.
              </Box>
            )}
          </Box> */}

          {/* Features */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: '30px',
              flexWrap: 'wrap',
              '@media (max-width:768px)': {
                flexDirection: 'column',
                gap: '15px'
              }
            }}
          >
            {[
              'Free 14-day trial',
              'No setup fees',
              'Cancel anytime'
            ].map((text) => (
              <Box
                key={text}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '0.9rem',
                  opacity: 0.9
                }}
              >
                <Box
                  component="i"
                  className="fas fa-check-circle"
                  sx={{ color: 'var(--accent)' }}
                />
                {text}
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default CTA;