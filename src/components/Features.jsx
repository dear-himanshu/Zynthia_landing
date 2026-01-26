// src/components/Features.js
import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const featuresData = [
  {
    id: 1,
    icon: 'fas fa-bolt',
    title: 'Smart Automation',
    description: 'Create custom automated workflows that trigger based on specific events, saving you hours of manual work.',
    color: '#3B36E9'
  },
  {
    id: 2,
    icon: 'fas fa-chart-line',
    title: 'Sales Pipeline Management',
    description: 'Visualize and track your sales pipeline with real-time analytics and predictive forecasting.',
    color: '#3B36E9'
  },
  {
    id: 3,
    icon: 'fas fa-home',
    title: 'Real Estate Tools',
    description: 'Specialized automation for property listings, client communications, and transaction management.',
    color: '#3B36E9'
  },
  {
    id: 4,
    icon: 'fas fa-envelope',
    title: 'Automated Communications',
    description: 'Send personalized emails, SMS, and follow-ups automatically based on customer behavior.',
    color: '#3B36E9'
  },
  {
    id: 5,
    icon: 'fas fa-tasks',
    title: 'Task Management',
    description: 'Assign, track, and automate tasks across your team with intelligent prioritization.',
    color: '#3B36E9'
  },
  {
    id: 6,
    icon: 'fas fa-plug',
    title: 'Third-Party Integrations',
    description: 'Connect Zynthia with your favorite tools like CRM, email platforms, and calendar apps.',
    color: '#3B36E9'
  }
];

const Features = () => {
  return (
    <Box
      id="features"
      sx={{
        py: '100px',
        backgroundColor: 'var(--white)'
      }}
    >
      <Container>
        <Box textAlign="center" mb="60px">
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: 'var(--text-dark)',
              mb: 2
            }}
          >
            Powerful Features
          </Typography>

          <Typography
            sx={{
              color: 'var(--text-light)',
              maxWidth: 700,
              mx: 'auto'
            }}
          >
            Zynthia offers a comprehensive set of tools to automate and optimize your business workflows
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '30px',
            '@media (max-width:768px)': {
              gridTemplateColumns: '1fr'
            }
          }}
        >
          {featuresData.map((feature) => (
            <Box
              key={feature.id}
              sx={{
                backgroundColor: 'var(--secondary)',
                borderRadius: '15px',
                padding: '40px 30px',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                boxShadow: 'var(--shadow)',
                border: '1px solid rgba(59, 54, 233, 0.15)',
                '&:hover': {
                  transform: 'translateY(-10px)',
                  boxShadow: '0 20px 40px rgba(59, 54, 233, 0.2)'
                },
                '@media (max-width:768px)': {
                  padding: '30px 20px'
                }
              }}
            >
              <Box
                sx={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 25px',
                  fontSize: '2rem',
                  transition: 'all 0.3s ease',
                  backgroundColor: `${feature.color}15`,
                  color: feature.color,
                  '.MuiBox-root:hover &': {
                    transform: 'scale(1.1)'
                  }
                }}
              >
                <i className={feature.icon}></i>
              </Box>

              <Typography
                sx={{
                  fontSize: '1.5rem',
                  mb: '15px',
                  color: 'var(--text-dark)',
                  fontWeight: 600
                }}
              >
                {feature.title}
              </Typography>

              <Typography
                sx={{
                  color: 'var(--text-light)',
                  mb: '20px',
                  fontSize: '0.95rem'
                }}
              >
                {feature.description}
              </Typography>

              <Box
                component="a"
                href="#"
                sx={{
                  color: '#3B36E9',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: '#2f2ad8'
                  }
                }}
              >
                Learn more →
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default Features;