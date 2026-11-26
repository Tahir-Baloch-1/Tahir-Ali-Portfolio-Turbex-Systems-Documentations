import React, { useState, useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import gsap from "gsap";

export default function Loader({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);
  const [bootText, setBootText] = useState("Initializing System...");
  const loaderRef = useRef(null);
  const cubeRef = useRef(null);
  const coreRef = useRef(null);

  // Boot text sequence
  const bootSequence = [
    "Initializing System...",
    "Loading Assets...",
    "Compiling Turbex Core...",
    "Establishing Connection...",
    "Ready."
  ];

  useEffect(() => {
    // 1. 3D Cube Rotation
    if (cubeRef.current) {
      gsap.to(cubeRef.current, {
        rotationX: 360,
        rotationY: 360,
        duration: 8,
        repeat: -1,
        ease: "none",
      });
    }

    // 2. Core Pulsing Effect
    if (coreRef.current) {
      gsap.to(coreRef.current, {
        scale: 1.5,
        opacity: 0.5,
        boxShadow: "0 0 40px 10px #38BDF8",
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }

    // 3. Progress Logic
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Random speed for realistic feel
      const increment = Math.floor(Math.random() * 5) + 2; 
      currentProgress += increment;

      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setBootText("System Online.");
        
        // 4. Exit Animation
        gsap.to(loaderRef.current, {
          scale: 1.1,
          opacity: 0,
          duration: 0.8,
          delay: 0.5,
          ease: "power3.inOut",
          onComplete: () => {
            if (onLoadingComplete) onLoadingComplete();
          }
        });
      }

      setProgress(currentProgress);

      // Update boot text based on progress
      if (currentProgress > 80) setBootText(bootSequence[4]);
      else if (currentProgress > 50) setBootText(bootSequence[3]);
      else if (currentProgress > 30) setBootText(bootSequence[2]);
      else if (currentProgress > 10) setBootText(bootSequence[1]);

    }, 120);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <Box
      ref={loaderRef}
      sx={{
        position: "fixed",
        inset: 0,
        bgcolor: "#020911",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        perspective: "1000px", // 3D effect ke liye
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.05) 0%, rgba(2, 9, 17, 0) 70%)`,
      }}
    >
      {/* Background Grid/Matrix Effect */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          opacity: 0.3,
          transform: "rotateX(60deg) scale(2)",
          transformOrigin: "center center",
          animation: "gridMove 10s linear infinite",
          "@keyframes gridMove": {
            "0%": { backgroundPosition: "0 0" },
            "100%": { backgroundPosition: "0 40px" }
          }
        }}
      />

      {/* 3D Cube Container */}
      <Box
        sx={{
          position: "relative",
          width: { xs: "150px", md: "200px" },
          height: { xs: "150px", md: "200px" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transformStyle: "preserve-3d",
          mb: 6,
        }}
      >
        {/* The Rotating 3D Cube */}
        <Box
          ref={cubeRef}
          sx={{
            width: "100%",
            height: "100%",
            position: "relative",
            transformStyle: "preserve-3d",
          }}
        >
          {/* Cube Faces (Wireframes) */}
          {[
            { transform: "translateZ(75px)", bg: "rgba(56, 189, 248, 0.05)" }, // Front
            { transform: "rotateY(180deg) translateZ(75px)", bg: "rgba(56, 189, 248, 0.05)" }, // Back
            { transform: "rotateY(90deg) translateZ(75px)", bg: "rgba(56, 189, 248, 0.08)" }, // Right
            { transform: "rotateY(-90deg) translateZ(75px)", bg: "rgba(56, 189, 248, 0.08)" }, // Left
            { transform: "rotateX(90deg) translateZ(75px)", bg: "rgba(56, 189, 248, 0.1)" }, // Top
            { transform: "rotateX(-90deg) translateZ(75px)", bg: "rgba(56, 189, 248, 0.1)" }, // Bottom
          ].map((face, i) => (
            <Box
              key={i}
              sx={{
                position: "absolute",
                width: "100%",
                height: "100%",
                border: "1.5px solid rgba(56, 189, 248, 0.4)",
                bgcolor: face.bg,
                backdropFilter: "blur(2px)",
                ...face,
              }}
            />
          ))}
        </Box>

        {/* Central Glowing Core */}
        <Box
          ref={coreRef}
          sx={{
            position: "absolute",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            bgcolor: "#38BDF8",
            boxShadow: "0 0 20px 5px #38BDF8",
            zIndex: 10,
          }}
        />
      </Box>

      {/* Text and Progress */}
      <Box sx={{ textAlign: "center", zIndex: 10, position: "relative" }}>
        
        {/* Boot Text with typing effect */}
        <Typography
          sx={{
            color: "#38BDF8",
            fontSize: { xs: "0.9rem", md: "1.1rem" },
            fontWeight: 600,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            mb: 2,
            fontFamily: "monospace",
            textShadow: "0 0 10px rgba(56, 189, 248, 0.5)",
          }}
        >
          {bootText}
        </Typography>

        {/* Progress Bar */}
        <Box
          sx={{
            width: { xs: "250px", md: "300px" },
            height: "4px",
            bgcolor: "rgba(56, 189, 248, 0.1)",
            borderRadius: "2px",
            overflow: "hidden",
            mb: 1,
          }}
        >
          <Box
            sx={{
              width: `${progress}%`,
              height: "100%",
              bgcolor: "#38BDF8",
              boxShadow: "0 0 10px #38BDF8",
              transition: "width 0.2s ease-out",
            }}
          />
        </Box>

        {/* Percentage */}
        <Typography
          sx={{
            color: "#64748B",
            fontSize: "0.75rem",
            fontFamily: "monospace",
            letterSpacing: "0.1em",
          }}
        >
          {progress}% // TAHIR_ALI_SYSTEM
        </Typography>
      </Box>
    </Box>
  );
}