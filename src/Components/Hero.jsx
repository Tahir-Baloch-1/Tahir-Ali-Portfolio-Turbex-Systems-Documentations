import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import { Link } from "react-router";
import gsap from "gsap";

const HIGHLIGHT_WORDS = [
  "Interfaces",
  "Libraries",
  "Web Apps",
  "Full-Stack UIs",
];

export default function HeroBanner() {
  const containerRef = useRef(null);
  const wordRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);

  // 1. Initial Page Load Animation (GSAP)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 2. Rotating Word inside the Selection Box (GSAP)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!wordRef.current) return;

      gsap.to(wordRef.current, {
        y: -14,
        opacity: 0,
        duration: 0.28,
        ease: "power2.in",
        onComplete: () => {
          setWordIndex((prev) => (prev + 1) % HIGHLIGHT_WORDS.length);
          gsap.fromTo(
            wordRef.current,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }
          );
        },
      });
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      ref={containerRef}
  sx={{
    position: "relative",
    // FIX: Height ko adjust karein taaki scroll na ho
    minHeight: { xs: "calc(100vh - 76px)", md: "calc(100vh - 76px)" },
    width: "100%",
    bgcolor: "#020911",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    px: 2,
    py: { xs: 6, md: 8 },
    overflow: "hidden",
    backgroundImage: `
      radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.16) 0%, rgba(2, 9, 17, 0) 62%)
    `,
  }}
    >
      {/* Background Dot-Matrix Pattern */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.35,
          backgroundImage: "radial-gradient(#38BDF8 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage:
            "radial-gradient(ellipse at center, transparent 35%, black 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, transparent 35%, black 85%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle Architectural Diagonal & Circuit Lines (SVG) */}
      <Box
        component="svg"
        viewBox="0 0 1440 480"
        preserveAspectRatio="none"
        fill="none"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.14,
          pointerEvents: "none",
        }}
      >
        <line x1="250" y1="0" x2="720" y2="480" stroke="#38BDF8" strokeWidth="1" />
        <line x1="1190" y1="0" x2="720" y2="480" stroke="#38BDF8" strokeWidth="1" />
        <polyline
          points="0,290 220,290 250,320 1190,320 1220,290 1440,290"
          stroke="#38BDF8"
          strokeWidth="1"
        />
      </Box>

      {/* Content Wrapper */}
      <Box sx={{ position: "relative", zIndex: 2, maxWidth: "1050px" }}>
        {/* Top Tagline */}
        <Typography
          className="hero-animate"
          sx={{
            color: "#38BDF8",
            fontSize: { xs: "0.75rem", sm: "0.9rem" },
            fontWeight: 600,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            mb: 2.5,
          }}
        >
          TAHIR ALI • REACT &amp; JS DEVELOPER • TURBEX
        </Typography>

        {/* Main Heading */}
        <Typography
          component="h1"
          className="hero-animate"
          sx={{
            color: "#F8FAFC",
            fontSize: { xs: "2rem", sm: "3.2rem", md: "4.2rem" },
            fontWeight: 500,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          Building Modern Frontend
          <Box component="span" sx={{ display: "block", mt: { xs: 1, sm: 1.5 } }}>
            And{" "}
            {/* Selection Bounding Box */}
            <Box
              component="span"
              sx={{
                position: "relative",
                display: "inline-block",
                px: { xs: 1.5, sm: 2.2 },
                py: 0.2,
                mx: 0.5,
                border: "1.5px solid #38BDF8",
                bgcolor: "rgba(56, 189, 248, 0.14)",
                color: "#F8FAFC",
                verticalAlign: "baseline",
              }}
            >
              {/* 4 Corner White Resize Handles */}
              {[
                { top: -4, left: -4 },
                { top: -4, right: -4 },
                { bottom: -4, left: -4 },
                { bottom: -4, right: -4 },
              ].map((pos, i) => (
                <Box
                  key={i}
                  component="span"
                  sx={{
                    position: "absolute",
                    width: "7px",
                    height: "7px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid #38BDF8",
                    ...pos,
                  }}
                />
              ))}

              {/* Animated Word */}
              <Box
                ref={wordRef}
                component="span"
                sx={{ display: "inline-block" }}
              >
                {HIGHLIGHT_WORDS[wordIndex]}
              </Box>
            </Box>{" "}
            That Scale!
          </Box>
        </Typography>

        {/* Action Buttons */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          className="hero-animate"
          // FIX: justifyContent ko sx ke andar dala
          sx={{ 
            mt: 4.5, 
            justifyContent: "center" 
          }}
        >
          <Button
            component={Link}
            to="/about"
            variant="contained"
            sx={{
              bgcolor: "#38BDF8",
              color: "#020911",
              fontWeight: 700,
              textTransform: "none",
              px: 3,
              py: 1.2,
              borderRadius: "8px",
              "&:hover": { bgcolor: "#0EA5E9", color: "#FFFFFF" },
            }}
          >
            About Me
          </Button>

          <Button
            component={Link}
            to="/TurbexSystems"
            onClick={() => window.scrollTo(0, 0)}
            variant="outlined"
            sx={{
              color: "#F8FAFC",
              borderColor: "rgba(56, 189, 248, 0.35)",
              fontWeight: 600,
              textTransform: "none",
              px: 3,
              py: 1.2,
              borderRadius: "8px",
              "&:hover": {
                borderColor: "#38BDF8",
                color: "#38BDF8",
                bgcolor: "rgba(56, 189, 248, 0.1)",
              },
            }}
          >
            Turbex Library
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}