import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";

export default function Loader({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Loader ki speed yahan control hoti hai (30ms = smooth)
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Jab 100% ho jaye, toh thoda ruk kar main page show karein
          setTimeout(() => {
            if (onLoadingComplete) onLoadingComplete();
          }, 600); 
          return 100;
        }
        // Random speed taaki natural lage (kabhi tez, kabhi slow)
        return prev + Math.floor(Math.random() * 8) + 2; 
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        bgcolor: "#020911", // Aapki site ka background color
        color: "#F8FAFC",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        overflow: "hidden",
        // Background par ek subtle glow
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.1) 0%, rgba(2, 9, 17, 0) 60%)`,
      }}
    >
      {/* Glowing Circular Progress */}
      <Box sx={{ position: "relative", display: "inline-flex", mb: 4 }}>
        {/* Background Circle */}
        <Box
          component="svg"
          sx={{ width: { xs: 120, md: 160 }, height: { xs: 120, md: 160 }, transform: "rotate(-90deg)" }}
        >
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            fill="none"
            stroke="rgba(56, 189, 248, 0.1)"
            strokeWidth="4"
          />
          {/* Progress Circle */}
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="283" // 2 * pi * r (approx)
            strokeDashoffset={283 - (283 * progress) / 100}
            style={{
              transition: "stroke-dashoffset 0.1s linear",
              filter: "drop-shadow(0 0 8px rgba(56, 189, 248, 0.8))",
            }}
          />
        </Box>

        {/* Percentage Text in Center */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: "1.5rem", md: "2rem" },
              fontWeight: 800,
              color: "#38BDF8",
              letterSpacing: "-0.05em",
            }}
          >
            {progress}%
          </Typography>
        </Box>
      </Box>

      {/* Brand Name */}
      <Typography
        sx={{
          fontSize: { xs: "1.2rem", md: "1.5rem" },
          fontWeight: 800,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          mb: 1,
        }}
      >
        Tahir <Box component="span" sx={{ color: "#38BDF8" }}>Ali</Box>
      </Typography>

      {/* Subtext */}
      <Typography
        sx={{
          color: "#64748B",
          fontSize: "0.75rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          animation: "pulse 1.5s ease-in-out infinite",
          "@keyframes pulse": {
            "0%, 100%": { opacity: 0.5 },
            "50%": { opacity: 1 },
          },
        }}
      >
        Loading Portfolio...
      </Typography>
    </Box>
  );
}