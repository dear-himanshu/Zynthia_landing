// src/components/Header.js
import React, { useState } from "react";
import { Box, Container, Typography, Link, IconButton } from "@mui/material";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = 80;
      const elementPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
      setMenuOpen(false);
    }
  };

  return (
    <Box
      component="header"
      sx={{
        backgroundColor: "var(--white)",
        boxShadow: "var(--shadow)",
        position: "fixed",
        width: "100%",
        zIndex: 1000,
        top: 0,
        background: "rgba(255,255,255,0.75)",
        backdropFilter: "blur(12px)",
        borderRadius: "0 0 1rem 1rem",
      }}
    >
      <Container>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: "20px",
          }}
        >
          {/* Logo */}
          <Link
            href="#"
            underline="none"
            sx={{
              display: "flex",
              alignItems: "center",
              fontSize: "1.8rem",
              fontWeight: 900,
              color: "#3B36E9",
            }}
          >
            <Box
              component="i"
              className="fas fa-robot"
              sx={{ mr: "10px", color: "#3B36E9" }}
            />
            ZYNTHIA
          </Link>

          {/* Desktop + Mobile Links */}
          <Box
            sx={{
              "@media (max-width:768px)": {
                position: "fixed",
                top: "80px",
                left: 0,
                width: "100%",
                backgroundColor: "var(--white)",
                boxShadow: "var(--shadow)",
                padding: "20px",
                transform: menuOpen ? "translateY(0)" : "translateY(-100%)",
                opacity: menuOpen ? 1 : 0,
                visibility: menuOpen ? "visible" : "hidden",
                transition: "all 0.3s ease",
              },
            }}
          >
            <Box
              component="ul"
              sx={{
                display: "flex",
                listStyle: "none",
                m: 0,
                p: 0,
                "@media (max-width:768px)": {
                  flexDirection: "column",
                },
              }}
            >
              {[
                { label: "Features", id: "features" },
                { label: "How It Works", id: "how-it-works" },
                { label: "Testimonials", id: "testimonials" },
                { label: "Pricing", id: "pricing" },
              ].map((item) => (
                <Box
                  component="li"
                  key={item.id}
                  sx={{
                    ml: "30px",
                    "@media (max-width:768px)": {
                      ml: 0,
                      my: "15px",
                    },
                  }}
                >
                  <Box
                    component="a"
                    onClick={() => scrollToSection(item.id)}
                    sx={{
                      textDecoration: "none",
                      color: "var(--text-dark)",
                      fontWeight: 500,
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        color: "#3B36E9",
                      },
                    }}
                  >
                    {item.label}
                  </Box>
                </Box>
              ))}

              {/* Replace the existing login button with these two buttons */}
              <Box
                component="li"
                sx={{
                  ml: "30px",
                  "@media (max-width:768px)": {
                    ml: 0,
                    mt: "15px",
                  },
                }}
              >
                <Link
                  href="/login"
                  sx={{
                    padding: "8px 20px",
                    borderRadius: "20px",
                    border: "1px solid #3B36E9",
                    color: "#3B36E9",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "all 0.3s ease",
                    mr: 2,
                    "&:hover": {
                      backgroundColor: "#3B36E9",
                      color: "#ffffff",
                    },
                  }}
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  sx={{
                    padding: "8px 20px",
                    borderRadius: "20px",
                    backgroundColor: "#3B36E9",
                    color: "#ffffff",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "#2A26CC",
                      boxShadow: "0 8px 24px rgba(59, 54, 233, 0.3)",
                    },
                  }}
                >
                  Sign Up
                </Link>
              </Box>
            </Box>
          </Box>

          {/* Mobile Toggle */}
          <IconButton
            onClick={toggleMenu}
            sx={{
              display: "none",
              fontSize: "1.5rem",
              "@media (max-width:768px)": {
                display: "block",
              },
            }}
          >
            <Box
              component="i"
              className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`}
            />
          </IconButton>
        </Box>
      </Container>
    </Box>
  );
};

export default Header;
