import React, { useState, useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import gsap from "gsap";

// Matrix style code lines
const CODE_LINES = [
  "import React from 'react';",
  "const App = () => {",
  "va useState(count, setCount, 0);",
  "return ( <Turbex /> );",
  "cue={handler}",
  "export default App;",
  "<Header />",
  "async function fetchData() {",
  "await api.getData();",
  "}",
];

export default function Loader({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const loaderRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const matrixRef = useRef(null);

  useEffect(() => {
    // 1. Rotating Rings
    if (ring1Ref.current && ring2Ref.current) {
      gsap.to(ring1Ref.current, { rotation: 360, duration: 3, repeat: -1, ease: "none" });
      gsap.to(ring2Ref.current, { rotation: -360, duration: 5, repeat: -1, ease: "none" });
    }

    // 2. Matrix Rain Animation + CRT Jitter Effect
    const columns = matrixRef.current?.children;
    if (columns) {
      Array.from(columns).forEach((col) => {
        // A. Falling Animation (Matrix Rain)
        gsap.fromTo(col,
          { y: "-100%" },
          {
            y: "100%",
            duration: gsap.utils.random(8, 15),
            repeat: -1,
            ease: "none",
            delay: gsap.utils.random(0, 5),
          }
        );

        // B. Horizontal Jitter (CRT Monitor Shake)
        gsap.to(col, {
          x: () => gsap.utils.random(-4, 4), // -4px se +4px tak left-right kaanpega
          duration: 0.05, // Bohot tezi se (60fps jaisa feel)
          repeat: -1,
          ease: "rough({ strength: 2, points: 20, taper: 'none' })", // Rough ease se random jhatke aate hain
        });
      });
    }

    // 3. Progress Logic & Random Glitch
    let currentProgress = 0;
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 3) + 1;
      currentProgress += increment;

      // Random Glitch Effect for Text
      if (Math.random() > 0.8) {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 150);
      }

      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Exit Animation
        gsap.to(loaderRef.current, {
          opacity: 0,
          scale: 1.1,
          filter: "blur(15px)",
          duration: 0.8,
          delay: 0.4,
          ease: "power3.inOut",
          onComplete: () => {
            if (onLoadingComplete) onLoadingComplete();
          }
        });
      }
      setProgress(currentProgress);
    }, 80);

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
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.08) 0%, rgba(2, 9, 17, 1) 80%)`,
      }}
    >
      {/* ================= MATRIX RAIN BACKGROUND (With Jitter) ================= */}
      <Box
        ref={matrixRef}
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          justifyContent: "space-around",
          opacity: 0.15,
          zIndex: 1,
          pointerEvents: "none",
          maskImage: "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)",
        }}
      >
        {/* 6 Columns of falling code */}
        {[1, 2, 3, 4, 5, 6].map((col, idx) => (
          <Box 
            key={idx} 
            sx={{ 
              display: "flex", 
              flexDirection: "column", 
              gap: 2,
              fontSize: { xs: "0.7rem", md: "0.9rem" },
              fontFamily: "monospace",
              color: "#38BDF8",
              fontWeight: 700,
              willChange: "transform", // Performance boost for animation
            }}
          >
             {/* Repeat code lines to fill the column */}
             {CODE_LINES.map((line, i) => (
               <Typography key={i} sx={{ whiteSpace: "nowrap" }}>{line}</Typography>
             ))}
             {CODE_LINES.map((line, i) => (
               <Typography key={i + 10} sx={{ whiteSpace: "nowrap", opacity: 0.5 }}>{line}</Typography>
             ))}
          </Box>
        ))}
      </Box>

      {/* ================= CENTRAL HOLOGRAPHIC CORE ================= */}
      <Box
        sx={{
          position: "relative",
          width: { xs: "260px", md: "320px" },
          height: { xs: "260px", md: "320px" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
        }}
      >
        {/* Outer Glow Ring */}
        <Box
          ref={ring2Ref}
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            border: "1px solid rgba(56, 189, 248, 0.2)",
            boxShadow: "0 0 40px rgba(56, 189, 248, 0.1)",
          }}
        />

        {/* Inner Rotating Dashed Ring */}
        <Box
          ref={ring1Ref}
          sx={{
            position: "absolute",
            width: "85%",
            height: "85%",
            borderRadius: "50%",
            border: "2px dashed rgba(56, 189, 248, 0.4)",
          }}
        />

        {/* Center Glass Core */}
        <Box
          sx={{
            width: "75%",
            height: "75%",
            borderRadius: "50%",
            background: "rgba(3, 14, 28, 0.7)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            boxShadow: "inset 0 0 40px rgba(56, 189, 248, 0.15), 0 0 30px rgba(0,0,0,0.8)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Scanning Line */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "3px",
              background: "linear-gradient(90deg, transparent, #38BDF8, transparent)",
              animation: "scan 2.5s linear infinite",
              boxShadow: "0 0 10px #38BDF8",
              "@keyframes scan": {
                "0%": { top: "5%" },
                "100%": { top: "95%" },
              },
            }}
          />

          {/* Main Percentage with Glitch Effect */}
          <Box sx={{ position: "relative" }}>
            {/* Glitch Layers (Only visible when glitching) */}
            {isGlitching && (
              <>
                <Typography
                  sx={{
                    position: "absolute",
                    inset: 0,
                    fontSize: { xs: "3rem", md: "4rem" },
                    fontWeight: 900,
                    color: "#F87171", // Red glitch
                    fontFamily: "monospace",
                    transform: "translate(-3px, 0)",
                    opacity: 0.8,
                  }}
                >
                  {progress}%
                </Typography>
                <Typography
                  sx={{
                    position: "absolute",
                    inset: 0,
                    fontSize: { xs: "3rem", md: "4rem" },
                    fontWeight: 900,
                    color: "#34D399", // Green glitch
                    fontFamily: "monospace",
                    transform: "translate(3px, 0)",
                    opacity: 0.8,
                  }}
                >
                  {progress}%
                </Typography>
              </>
            )}
            
            {/* Main Text */}
            <Typography
              sx={{
                fontSize: { xs: "3rem", md: "4rem" },
                fontWeight: 900,
                color: "#F8FAFC",
                lineHeight: 1,
                fontFamily: "monospace",
                textShadow: "0 0 20px rgba(56, 189, 248, 0.6)",
                zIndex: 1,
                position: "relative",
              }}
            >
              {progress}
              <Box component="span" sx={{ fontSize: "1.2rem", color: "#38BDF8", ml: 0.5 }}>%</Box>
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* ================= BOTTOM BRANDING ================= */}
      <Box sx={{ mt: 6, textAlign: "center", zIndex: 2 }}>
        <Typography
          sx={{
            fontSize: { xs: "1.8rem", md: "2.2rem" },
            fontWeight: 900,
            color: "#F8FAFC",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            mb: 1.5,
            textShadow: "0 0 15px rgba(255,255,255,0.2)",
          }}
        >
          Tahir <Box component="span" sx={{ color: "#38BDF8" }}>Ali</Box>
        </Typography>
        
        {/* Loading Text with animated dots */}
        <Typography
          sx={{
            color: "#94A3B8",
            fontSize: "0.8rem",
            fontFamily: "monospace",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
          }}
        >
          <Box component="span" sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#38BDF8", animation: "pulse 0.8s infinite alternate" }} />
          System Booting
          <Box component="span" sx={{ animation: "blink 1.5s infinite", "@keyframes blink": { "0%, 100%": { opacity: 1 }, "50%": { opacity: 0 } } }}>...</Box>
        </Typography>
      </Box>
    </Box>
  );
}