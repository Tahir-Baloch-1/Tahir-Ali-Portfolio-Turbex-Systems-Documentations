import React from "react";
import { Box } from "@mui/material";
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/Hero";
import About from "../Components/About";
import SkillsSection from "../Components/SkillsSection";
import Project from "../Components/Project";
import TurbexLibrary from "../Components/TurbexLibrary";
import Contact from "../Components/Contact";

export default function HomePage() {
  return (
    <Box sx={{ bgcolor: "#020911", color: "#F8FAFC", minHeight: "100vh" }}>
      <Navbar />

      <Box component="main">
        <Box id="home">
          <HeroSection />
        </Box>

        <Box id="about">
          <About />
        </Box>

        <Box id="skills">
          <SkillsSection />
        </Box>

        <Box id="project">
          <Project />
        </Box>

        <Box id="library">
          <TurbexLibrary />
        </Box>

        <Box id="contact">
          <Contact />
        </Box>
      </Box>
    </Box>
  );
}