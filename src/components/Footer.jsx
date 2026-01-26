// src/components/Footer.js
import React from 'react';
import { Box, Container, Typography, Link } from '@mui/material';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: 'Features', href: '#' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Pricing', href: '#' },
      { label: 'Integrations', href: '#' },
      { label: 'Updates', href: '#' }
    ],
    company: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Contact', href: '#' }
    ],
    resources: [
      { label: 'Documentation', href: '#' },
      { label: 'Help Center', href: '#' },
      { label: 'Community', href: '#' },
      { label: 'Webinars', href: '#' },
      { label: 'API Reference', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: 'fab fa-twitter', href: '#' },
    { icon: 'fab fa-facebook-f', href: '#' },
    { icon: 'fab fa-linkedin-in', href: '#' },
    { icon: 'fab fa-instagram', href: '#' },
    { icon: 'fab fa-youtube', href: '#' }
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#1a1a2e',
        color: 'white',
        pt: '80px',
        pb: '30px'
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: '50px',
            mb: '50px',
            '@media (max-width:992px)': {
              gridTemplateColumns: '1fr 1fr',
              gap: '40px'
            },
            '@media (max-width:768px)': {
              gridTemplateColumns: '1fr',
              gap: '30px'
            }
          }}
        >
          {/* About */}
          <Box sx={{ maxWidth: 300 }}>
            <Link
              href="#"
              underline="none"
              sx={{
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 700,
                display: 'inline-block',
                mb: '20px'
              }}
            >
              🤖 ZYNTHIA
            </Link>

            <Typography
              sx={{
                color: '#aaa',
                mb: '25px',
                fontSize: '0.9rem',
                lineHeight: 1.6
              }}
            >
              Workflow automation platform designed specifically for sales teams and real estate professionals to streamline processes and boost productivity.
            </Typography>

            <Box sx={{ display: 'flex', gap: '15px' }}>
              {socialLinks.map((social, index) => (
                <Box
                  key={index}
                  component="a"
                  href={social.href}
                  sx={{
                    width: 40,
                    height: 40,
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: '#3B36E9',
                      transform: 'translateY(-3px)'
                    }
                  }}
                >
                  <i className={social.icon}></i>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <Box key={section}>
              <Typography
                sx={{
                  fontSize: '1.2rem',
                  mb: '25px',
                  color: 'white',
                  fontWeight: 600
                }}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Typography>

              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                {links.map((link, index) => (
                  <Box
                    key={index}
                    component="li"
                    sx={{ mb: '15px' }}
                  >
                    <Box
                      component="a"
                      href={link.href}
                      sx={{
                        color: '#aaa',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          color: '#ffffff',
                          pl: '5px'
                        }
                      }}
                    >
                      {link.label}
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        {/* Bottom */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pt: '30px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            '@media (max-width:768px)': {
              flexDirection: 'column',
              gap: '20px',
              textAlign: 'center'
            }
          }}
        >
          <Typography sx={{ color: '#aaa', fontSize: '0.9rem' }}>
            © {currentYear} Zynthia. All rights reserved.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              gap: '30px',
              '@media (max-width:768px)': {
                flexDirection: 'column',
                gap: '15px'
              }
            }}
          >
            <Link href="#" underline="none" sx={{ color: '#aaa', fontSize: '0.9rem', '&:hover': { color: '#ffffff' } }}>
              Privacy Policy
            </Link>
            <Link href="#" underline="none" sx={{ color: '#aaa', fontSize: '0.9rem', '&:hover': { color: '#ffffff' } }}>
              Terms of Service
            </Link>
            <Link href="#" underline="none" sx={{ color: '#aaa', fontSize: '0.9rem', '&:hover': { color: '#ffffff' } }}>
              Cookie Policy
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;