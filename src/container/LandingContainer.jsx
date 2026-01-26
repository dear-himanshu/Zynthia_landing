import React from "react";
import { Box } from "@mui/material";

import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

const LandingContainer = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",

        // ✅ Premium SaaS background
        background: `
          linear-gradient(
            180deg,
            #f7f8ff 0%,
            #ffffff 35%,
            #f6f7ff 100%
          )
        `,
      }}
    >
      {/* Navbar */}
      <Header />

      {/* Page sections */}
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <CTA />
      <Footer />
    </Box>
  );
};

export default LandingContainer;