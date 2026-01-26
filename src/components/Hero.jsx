// src/components/Hero.js
import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';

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
    <Box
      className="hero"
      sx={{
        pt: '180px',
        pb: '100px',
        background: 'linear-gradient(135deg, #f8f9ff 0%, #eef1ff 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background:
            'linear-gradient(135deg, rgba(58, 54, 233, 0.1) 0%, rgba(255, 107, 107, 0.1) 100%)',
          top: -300,
          right: -200,
          zIndex: 1
        }
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 2,
            '@media (max-width:992px)': {
              flexDirection: 'column',
              textAlign: 'center'
            }
          }}
        >
          {/* Text */}
          <Box
            sx={{
              flex: 1,
              maxWidth: 600,
              '@media (max-width:992px)': {
                mb: '50px'
              }
            }}
          >
            <Typography
              component="h1"
              sx={{
                fontSize: '3.5rem',
                color: 'var(--text-dark)',
                mb: '1.5rem',
                fontWeight: 700,
                '@media (max-width:992px)': {
                  fontSize: '2.8rem'
                },
                '@media (max-width:768px)': {
                  fontSize: '2.3rem'
                }
              }}
            >
              Automate Your{' '}
              <Box component="span" sx={{ color: '#3B36E9' }}>
                Sales & Real Estate
              </Box>{' '}
              Workflows
            </Typography>

            <Typography
              sx={{
                fontSize: '1.2rem',
                color: 'var(--text-light)',
                mb: '2rem'
              }}
            >
              Zynthia streamlines your business processes, automates repetitive tasks,
              and boosts productivity with intelligent workflow automation designed for
              sales teams and real estate professionals.
            </Typography>

            <Box
              sx={{
                display: 'flex',
                gap: '15px',
                mb: '3rem',
                '@media (max-width:768px)': {
                  flexDirection: 'column',
                  alignItems: 'center'
                }
              }}
            >
              <Button
                onClick={handleGetStarted}
                sx={{
                  backgroundColor: '#3B36E9',
                  color: '#ffffff',
                  px: 4,
                  py: 1.5,
                  borderRadius: '30px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#2f2ad8'
                  }
                }}
              >
                Start Free Trial
              </Button>

              <Button
                onClick={handleDemo}
                sx={{
                  px: 4,
                  py: 1.5,
                  borderRadius: '30px',
                  color: '#3B36E9',
                  border: '2px solid #3B36E9',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#3B36E9',
                    color: '#ffffff'
                  }
                }}
              >
                Schedule a Demo
              </Button>
            </Box>

            <Box
              sx={{
                display: 'flex',
                gap: '30px',
                '@media (max-width:992px)': {
                  justifyContent: 'center'
                }
              }}
            >
              {[
                { value: '2,500+', label: 'Happy Customers' },
                { value: '40%', label: 'Faster Deals' },
                { value: '70%', label: 'Time Saved' }
              ].map((stat) => (
                <Box key={stat.label}>
                  <Typography
                    sx={{
                      fontSize: '2rem',
                      color: '#3B36E9',
                      mb: '5px',
                      fontWeight: 700
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '0.9rem',
                      color: 'var(--text-light)',
                      m: 0
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Image */}
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              justifyContent: 'flex-end'
            }}
          >
            <Box
              sx={{
                width: 500,
                maxWidth: '100%',
                background: 'white',
                borderRadius: '15px',
                boxShadow: 'var(--shadow)',
                overflow: 'hidden',
                '@media (max-width:768px)': {
                  width: '100%'
                }
              }}
            >
              <Box sx={{ background: '#3B36E9', px: 2.5, py: 2 }}>
                <Box sx={{ display: 'flex', gap: '8px' }}>
                  {[1, 2, 3].map((i) => (
                    <Box
                      key={i}
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.3)'
                      }}
                    />
                  ))}
                </Box>
              </Box>

              <Box
                sx={{
                  p: 2.5,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '15px'
                }}
              >
                <Box
                  sx={{
                    gridColumn: 'span 2',
                    background: 'var(--secondary)',
                    borderRadius: '8px',
                    p: 2
                  }}
                >
                  <Typography sx={{ fontSize: '0.9rem', mb: 2 }}>
                    Sales Pipeline
                  </Typography>
                  {[1, 2, 3].map((i) => (
                    <Box
                      key={i}
                      sx={{
                        height: 8,
                        background: '#3B36E9',
                        borderRadius: '4px',
                        mb: '10px',
                        width: i === 1 ? '100%' : i === 2 ? '80%' : '60%'
                      }}
                    />
                  ))}
                </Box>

                <Box
                  sx={{
                    gridRow: 'span 2',
                    background: 'var(--secondary)',
                    borderRadius: '8px',
                    p: 2
                  }}
                >
                  <Typography sx={{ fontSize: '0.9rem', mb: 2 }}>
                    Automation Stats
                  </Typography>
                  <Box
                    sx={{
                      width: 100,
                      height: 100,
                      borderRadius: '50%',
                      background:
                        'conic-gradient(#3B36E9 70%, #e0e0e0 0)',
                      mx: 'auto'
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    background: 'var(--secondary)',
                    borderRadius: '8px',
                    p: 2
                  }}
                >
                  <Typography sx={{ fontSize: '0.9rem', mb: 2 }}>
                    Recent Activities
                  </Typography>
                  {[1, 2, 3].map((i) => (
                    <Box
                      key={i}
                      sx={{
                        height: 8,
                        background: 'var(--text-light)',
                        borderRadius: '4px',
                        mb: '10px',
                        opacity: 0.3
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;