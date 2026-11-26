import React from "react";
import { Box } from "@mui/material";
import Navbar from "./Navbar";
import HeroSection from "./Hero";
import About from "./About";
import SkillsSection from "./SkillsSection";
import Project from "./Project";
import TurbexLibrary from "./TurbexLibrary";
import Contact from "./Contact";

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