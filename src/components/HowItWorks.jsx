// src/components/HowItWorks.js
import React, { useState } from 'react';
import { Box, Container, Typography } from '@mui/material';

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
    <Box
      id="how-it-works"
      sx={{
        py: '100px',
        backgroundColor: 'var(--light-bg)'
      }}
    >
      <Container>
        <Box textAlign="center" mb="60px">
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, mb: 2, color: 'var(--text-dark)' }}
          >
            How Zynthia Works
          </Typography>
          <Typography sx={{ color: 'var(--text-light)' }}>
            Get started with Zynthia in just a few simple steps
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
          {/* Steps */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              position: 'relative',
              mb: '60px',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 40,
                left: '15%',
                right: '15%',
                height: 3,
                background:
                  'linear-gradient(to right, #3B36E9 33%, #ddd 33%, #ddd 66%, #3B36E9 66%)',
                zIndex: 1
              },
              '@media (max-width:768px)': {
                flexDirection: 'column',
                gap: '40px',
                '&::before': {
                  display: 'none'
                }
              }
            }}
          >
            {stepsData.map((step) => (
              <Box
                key={step.id}
                onMouseEnter={() => setActiveStep(step.id)}
                sx={{
                  flex: 1,
                  textAlign: 'center',
                  px: '20px',
                  position: 'relative',
                  zIndex: 2,
                  transition: 'all 0.3s ease',
                  opacity: activeStep === step.id ? 1 : 0.6
                }}
              >
                <Typography
                  sx={{
                    fontSize: '1.2rem',
                    fontWeight: 800,
                    color: '#3B36E9',
                    mb: '15px',
                    fontFamily: 'Montserrat, sans-serif'
                  }}
                >
                  {step.number}
                </Typography>

                <Box
                  sx={{
                    width: 70,
                    height: 70,
                    borderRadius: '50%',
                    backgroundColor:
                      activeStep === step.id ? '#3B36E9' : 'white',
                    color:
                      activeStep === step.id ? 'white' : '#3B36E9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.8rem',
                    mx: 'auto',
                    mb: '20px',
                    boxShadow: 'var(--shadow)',
                    transition: 'all 0.3s ease',
                    transform:
                      activeStep === step.id ? 'scale(1.1)' : 'scale(1)'
                  }}
                >
                  <i className={step.icon}></i>
                </Box>

                <Typography sx={{ fontSize: '1.3rem', mb: '15px' }}>
                  {step.title}
                </Typography>

                <Typography
                  sx={{
                    color: 'var(--text-light)',
                    fontSize: '0.9rem',
                    mb: '15px'
                  }}
                >
                  {step.description}
                </Typography>

                <Box
                  onClick={() => setActiveStep(step.id)}
                  sx={{
                    fontSize: '1.5rem',
                    color: '#3B36E9',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.2)'
                    }
                  }}
                >
                  {activeStep === step.id ? '●' : '○'}
                </Box>
              </Box>
            ))}
          </Box>

          {/* Workflow visual */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '30px',
              mt: '50px',
              '@media (max-width:768px)': {
                flexDirection: 'column',
                gap: '20px'
              }
            }}
          >
            {[
              { icon: 'fas fa-plug', label: 'Connect', id: 1 },
              { icon: 'fas fa-sitemap', label: 'Design', id: 2 },
              { icon: 'fas fa-rocket', label: 'Automate', id: 3 }
            ].map((item, index) => (
              <React.Fragment key={item.id}>
                <Box
                  sx={{
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    transform:
                      activeStep === item.id ? 'scale(1.1)' : 'scale(1)'
                  }}
                >
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      background: 'white',
                      borderRadius: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: '15px',
                      color: '#3B36E9',
                      fontSize: '2rem',
                      boxShadow: 'var(--shadow)'
                    }}
                  >
                    <i className={item.icon}></i>
                  </Box>
                  <Typography>{item.label}</Typography>
                </Box>

                {index < 2 && (
                  <Box
                    sx={{
                      color: '#3B36E9',
                      fontSize: '1.5rem',
                      opacity: 0.5,
                      '@media (max-width:768px)': {
                        transform: 'rotate(90deg)'
                      }
                    }}
                  >
                    <i className="fas fa-arrow-right"></i>
                  </Box>
                )}
              </React.Fragment>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HowItWorks;