import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaReact,
  FaLayerGroup,
  FaGitAlt,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";
import { RiTailwindCssFill, RiNextjsFill } from "react-icons/ri";
import { TbForms, TbShieldCheck } from "react-icons/tb";
import { SiRedux, SiExpress, SiNuxt } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

// Total 16 Skills: 8 Top Row + 8 Bottom Row
const SKILLS = [
  // Row 1 (8 items)
  { id: "html", name: "HTML5", color: "#F97316", icon: FaHtml5, row: 1 },
  { id: "css", name: "CSS3", color: "#38BDF8", icon: FaCss3Alt, row: 1 },
  { id: "js", name: "JavaScript", color: "#FACC15", icon: FaJs, row: 1 },
  { id: "bootstrap", name: "Bootstrap", color: "#A855F7", icon: FaBootstrap, row: 1 },
  { id: "tailwind", name: "Tailwind", color: "#22D3EE", icon: RiTailwindCssFill, row: 1 },
  { id: "mui", name: "Material UI", color: "#38BDF8", icon: FaLayerGroup, row: 1 },
  { id: "formik", name: "Formik", color: "#60A5FA", icon: TbForms, row: 1 },
  { id: "yup", name: "Yup", color: "#34D399", icon: TbShieldCheck, row: 1 },
  
  // Row 2 (8 items)
  { id: "react", name: "React.js", color: "#38BDF8", icon: FaReact, row: 2 },
  { id: "git", name: "Git", color: "#F05032", icon: FaGitAlt, row: 2 },
  { id: "github", name: "GitHub", color: "#FFFFFF", icon: FaGithub, row: 2 },
  { id: "redux", name: "Redux", color: "#764ABC", icon: SiRedux, row: 2 },
  { id: "nextjs", name: "Next.js", color: "#FFFFFF", icon: RiNextjsFill, row: 2 },
  { id: "nodejs", name: "Node.js", color: "#68A063", icon: FaNodeJs, row: 2 },
  { id: "express", name: "Express.js", color: "#FFFFFF", icon: SiExpress, row: 2 },
  { id: "nuxtjs", name: "Nuxt.js", color: "#00DC82", icon: SiNuxt, row: 2 },
];

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const badgeRef = useRef(null);
  const cardRefs = useRef([]);
  const cardPathRefs = useRef([]);

  const [wires, setWires] = useState([]);
  const [drawnIdx, setDrawnIdx] = useState(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  // Wires calculate karna
  const measureWires = () => {
    const wrapper = wrapperRef.current;
    const badge = badgeRef.current;
    if (!wrapper || !badge) return;

    const wRect = wrapper.getBoundingClientRect();
    const bRect = badge.getBoundingClientRect();

    const startX = bRect.left + bRect.width / 2 - wRect.left;
    const startY = bRect.bottom - wRect.top;

    const nextWires = cardRefs.current
      .map((card, idx) => {
        if (!card) return null;
        const cRect = card.getBoundingClientRect();
        
        const endX = cRect.left + cRect.width / 2 - wRect.left;
        const endY = cRect.top - wRect.top;

        const cp1Y = startY + (endY - startY) * 0.5;
        const cp2Y = startY + (endY - startY) * 0.5;
        const d = `M ${startX} ${startY} C ${startX} ${cp1Y}, ${endX} ${cp2Y}, ${endX} ${endY}`;

        return { id: SKILLS[idx].id, color: SKILLS[idx].color, d };
      })
      .filter(Boolean);

    setWires(nextWires);
  };

  useLayoutEffect(() => {
    measureWires();
    const timer = setTimeout(measureWires, 150);
    window.addEventListener("resize", measureWires);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", measureWires);
    };
  }, []);

  // Border Light Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      cardPathRefs.current.forEach((pathEl, idx) => {
        if (!pathEl) return;

        const rect = cardRefs.current[idx].getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        const r = 16;

        const d = `M ${r},0 
                   H ${w - r} 
                   A ${r},${r} 0 0 1 ${w},${r} 
                   V ${h - r} 
                   A ${r},${r} 0 0 1 ${w - r},${h} 
                   H ${r} 
                   A ${r},${r} 0 0 1 0,${h - r} 
                   V ${r} 
                   A ${r},${r} 0 0 1 ${r},0 Z`;
        pathEl.setAttribute("d", d);

        const length = pathEl.getTotalLength();
        const dashLength = 120; 
        const gapLength = length - dashLength;

        gsap.set(pathEl, {
          strokeDasharray: `${dashLength} ${gapLength}`,
          strokeDashoffset: length,
          opacity: 1,
        });

        gsap.to(pathEl, {
          strokeDashoffset: 0,
          duration: 3,
          ease: "power1.inOut",
          repeat: -1,
          delay: idx * 0.15,
          onRepeat: () => {
            gsap.set(pathEl, { strokeDashoffset: length });
          },
        });
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 85%",
        onEnter: () => gsap.globalTimeline.play(),
        onLeaveBack: () => gsap.globalTimeline.pause(),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardClick = (idx) => {
    const isClosing = drawnIdx === idx;
    setDrawnIdx(isClosing ? null : idx);

    const cards = cardRefs.current.filter(Boolean);
    cards.forEach((card, i) => {
      if (!isClosing && i === idx) {
        gsap.to(card, { scale: 1.1, y: -5, duration: 0.3, ease: "back.out(2)", overwrite: "auto" });
      } else {
        gsap.to(card, { scale: 1, y: 0, duration: 0.3, ease: "power2.out", overwrite: "auto" });
      }
    });
  };

  return (
    <Box
      ref={sectionRef}
      component="section"
      sx={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        bgcolor: "#020911",
        color: "#F8FAFC",
        display: "flex",
        alignItems: "center",
        px: { xs: 2, sm: 4, md: 8 },
        py: 8,
        overflow: "hidden",
        backgroundImage: `radial-gradient(circle at 50% 30%, rgba(56, 189, 248, 0.12) 0%, rgba(2, 9, 17, 0) 60%)`,
      }}
    >
      <Box
        ref={wrapperRef}
        sx={{
          maxWidth: "1200px",
          width: "100%",
          mx: "auto",
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Wires SVG */}
        <Box
          component="svg"
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none", zIndex: 1 }}
        >
          {wires.map((wire) => (
            <path key={wire.id} d={wire.d} fill="none" stroke={wire.color} strokeOpacity={0.25} strokeWidth="2" strokeLinecap="round" />
          ))}
        </Box>

        {/* My Skills Badge */}
        <Box
          ref={badgeRef}
          sx={{
            position: "relative",
            zIndex: 3,
            px: 5,
            py: 2,
            borderRadius: "12px",
            bgcolor: "#041222",
            border: "2px solid #38BDF8",
            boxShadow: "0 0 20px rgba(56, 189, 248, 0.4)",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: -2,
              background: "conic-gradient(from 0deg, transparent 70%, #38BDF8 100%)",
              animation: "spin 3s linear infinite",
              zIndex: -1,
            },
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              bgcolor: "#041222",
              borderRadius: "10px",
              zIndex: -1,
            },
            "@keyframes spin": {
              "100%": { transform: "rotate(360deg)" },
            },
          }}
        >
          <Typography component="h2" sx={{ fontSize: "2rem", fontWeight: 700, color: "#F8FAFC", position: "relative", zIndex: 1 }}>
            My <Box component="span" sx={{ color: "#38BDF8" }}>Skills</Box>
          </Typography>
        </Box>

        <Box sx={{ height: { xs: 60, md: 100 } }} />

        {/* Skills Grid - 2 Rows, 8 items each */}
        <Box
          sx={{
            position: "relative",
            zIndex: 3,
            width: "100%",
            display: "grid",
            gridTemplateColumns: "repeat(8, 1fr)",
            gap: 3,
            alignItems: "start",
            justifyItems: "center",
            "@media (max-width: 900px)": {
              gridTemplateColumns: "repeat(4, 1fr)",
            },
            "@media (max-width: 600px)": {
              gridTemplateColumns: "repeat(3, 1fr)",
            },
          }}
        >
          {SKILLS.map((skill, idx) => {
            const IconComponent = skill.icon;
            const isDrawn = drawnIdx === idx;
            const isRow2 = skill.row === 2;

            return (
              <Box
                key={skill.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 1.5,
                  mt: isRow2 ? 6 : 0,
                }}
              >
                <Box
                  ref={(el) => (cardRefs.current[idx] = el)}
                  onClick={() => handleCardClick(idx)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  sx={{
                    width: { xs: 80, sm: 90, md: 100 },
                    height: { xs: 85, sm: 95, md: 105 },
                    borderRadius: "16px",
                    position: "relative",
                    bgcolor: "rgba(3, 14, 28, 0.95)",
                    border: `1.5px solid ${isDrawn ? skill.color : `${skill.color}44`}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    transition: "border-color 0.3s ease",
                    "&:hover": { borderColor: skill.color },
                  }}
                >
                  <svg
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", borderRadius: "16px", overflow: "hidden" }}
                  >
                    <path
                      ref={(el) => (cardPathRefs.current[idx] = el)}
                      fill="none"
                      stroke={skill.color}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ filter: `drop-shadow(0 0 6px ${skill.color})` }}
                    />
                  </svg>

                  <Box
                    sx={{
                      color: skill.color,
                      fontSize: { xs: "2.2rem", sm: "2.5rem", md: "2.8rem" },
                      display: "flex",
                      zIndex: 2,
                      filter: isDrawn || hoveredIdx === idx ? `drop-shadow(0 0 10px ${skill.color})` : "none",
                    }}
                  >
                    <IconComponent />
                  </Box>
                </Box>

                <Typography
                  sx={{
                    fontSize: { xs: "0.75rem", md: "0.85rem" },
                    fontWeight: 600,
                    color: isDrawn || hoveredIdx === idx ? skill.color : "#94A3B8",
                  }}
                >
                  {skill.name}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}