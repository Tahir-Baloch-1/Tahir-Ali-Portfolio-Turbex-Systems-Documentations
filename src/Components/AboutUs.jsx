import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, Stack, Button } from "@mui/material";
import { Link } from "react-router";
import gsap from "gsap";
import tahirPhoto from "../assets/images/tahir-ali-avatar.jpg";

const HIGHLIGHTS = [
  {
    id: "01",
    num: "01",
    title: "Frontend Craft",
    shortLabel: "01 • Frontend Craft",
    fullDetail:
      "I build clean, responsive, and structured web interfaces using HTML5, CSS3, JavaScript, Bootstrap, Tailwind CSS, Material UI, Formik, and Yup—focusing on layout hierarchy, form validation, smooth motion, and practical usability across screen sizes.",
    spot: {
      top: { xs: "6%", sm: "8%" },
      left: { xs: "2%", sm: "-10%" },
    },
  },
  {
    id: "02",
    num: "02",
    title: "React & State",
    shortLabel: "02 • React & State",
    fullDetail:
      "I develop dynamic user interfaces with React.js and manage application state using Redux. I also work with Next.js and Nuxt.js for server-side rendering, routing, and scalable frontend architecture.",
    spot: {
      top: { xs: "48%", sm: "46%" },
      right: { xs: "-6%", sm: "-16%" },
    },
  },
  {
    id: "03",
    num: "03",
    title: "Backend & Tools",
    shortLabel: "03 • Backend & Tools",
    fullDetail:
      "I handle backend logic with Node.js and Express.js, and manage version control and collaboration through Git and GitHub. Every tool I use is aimed at making development workflows faster, cleaner, and more reliable.",
    spot: {
      bottom: { xs: "4%", sm: "6%" },
      left: { xs: "6%", sm: "-6%" },
    },
  },
];

function PointerIcon({ active }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      sx={{
        width: 15,
        height: 15,
        flexShrink: 0,
        color: active ? "#020911" : "#38BDF8",
        transition: "color 0.2s ease",
      }}
    >
      <path
        fill="currentColor"
        d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.45 0 .67-.54.35-.85L6.35 2.86a.5.5 0 0 0-.85.35Z"
      />
    </Box>
  );
}

export default function AboutSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const detailRef = useRef(null);
  const nodeRefs = useRef([]);
  const [selectedId, setSelectedId] = useState("01");

  const activePoint =
    HIGHLIGHTS.find((item) => item.id === selectedId) || null;

  useEffect(() => {
    // FIX: Check if ref exists before starting GSAP
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: "power3.out",
      });

      const loopTweens = nodeRefs.current.map((el, idx) => {
        if (!el) return null;
        const phase = { t: idx * 1.4 };

        return gsap.to(phase, {
          t: phase.t + Math.PI * 2,
          duration: 6.5 + idx * 1.1,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            const x = Math.cos(phase.t) * 14 + Math.sin(phase.t * 2) * 5;
            const y = Math.sin(phase.t) * 11;
            gsap.set(el, { x, y });
          },
        });
      });

      return () => {
        loopTweens.forEach((tw) => tw && tw.kill());
      };
    }, sectionRef);

    // FIX: Check before reverting to prevent Invalid Scope error
    return () => {
      if (sectionRef.current) {
        ctx.revert();
      } else {
        ctx.kill(); // Sirf tweens ko kill karo, DOM scope ko chhedne ki zaroorat nahi
      }
    };
  }, []);

  useEffect(() => {
    if (!detailRef.current || !activePoint) return;
    gsap.fromTo(
      detailRef.current,
      { y: 10, opacity: 0.35 },
      { y: 0, opacity: 1, duration: 0.32, ease: "power2.out" }
    );
  }, [selectedId]);

  const handleToggleNode = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <Box
      ref={sectionRef}
      component="section"
      sx={{
        position: "relative",
        minHeight: { xs: "auto", md: "calc(100vh - 78px)" },
        width: "100%",
        color: "#F8FAFC",
        display: "flex",
        alignItems: "center",
        px: { xs: 3, sm: 6, md: 10 },
        py: { xs: 6, md: 3 },
        overflow: "hidden",
        backgroundImage: `
          radial-gradient(circle at 26% 50%, rgba(56, 189, 248, 0.13) 0%, rgba(2, 9, 17, 0) 52%),
          radial-gradient(circle at 78% 50%, rgba(56, 189, 248, 0.08) 0%, rgba(2, 9, 17, 0) 56%)
        `,
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 6, md: 7 }}
        sx={{
          maxWidth: "1220px",
          width: "100%",
          mx: "auto",
          position: "relative",
          zIndex: 2,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Left Side: Photo with Surrounding Moving Nodes + Pointer Icons */}
        <Box
          ref={stageRef}
          className="about-reveal"
          sx={{
            position: "relative",
            width: { xs: "330px", sm: "450px", md: "470px" },
            height: { xs: "360px", sm: "430px", md: "440px" },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {/* Original Unmodified Photo */}
          <Box
            sx={{
              width: { xs: "215px", sm: "265px", md: "285px" },
              height: { xs: "250px", sm: "310px", md: "330px" },
              borderRadius: "16px",
              overflow: "hidden",
              border: "1.5px solid rgba(56, 189, 248, 0.5)",
              boxShadow: "0 14px 34px rgba(0, 0, 0, 0.55)",
              position: "relative",
              zIndex: 2,
            }}
          >
            <Box
              component="img"
              src={tahirPhoto}
              alt="Tahir Ali"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 18%",
                display: "block",
              }}
            />
          </Box>

          {/* Surrounding Nodes with Pointer Icons */}
          {HIGHLIGHTS.map((item, idx) => {
            const isOpen = selectedId === item.id;

            return (
              <Box
                key={item.id}
                ref={(el) => {
                  nodeRefs.current[idx] = el;
                }}
                onClick={() => handleToggleNode(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleToggleNode(item.id);
                  }
                }}
                sx={{
                  position: "absolute",
                  ...item.spot,
                  zIndex: isOpen ? 6 : 4,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.8,
                  px: 1.7,
                  py: 0.85,
                  borderRadius: "999px",
                  cursor: "pointer",
                  userSelect: "none",
                  whiteSpace: "nowrap",
                  bgcolor: isOpen ? "#38BDF8" : "rgba(2, 9, 17, 0.92)",
                  color: isOpen ? "#020911" : "#F8FAFC",
                  border: "1px solid",
                  borderColor: isOpen
                    ? "#38BDF8"
                    : "rgba(56, 189, 248, 0.45)",
                  boxShadow: isOpen
                    ? "0 0 20px rgba(56, 189, 248, 0.55)"
                    : "0 8px 20px rgba(0, 0, 0, 0.45)",
                  fontSize: { xs: "0.74rem", sm: "0.82rem" },
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  transition:
                    "background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    borderColor: "#38BDF8",
                    boxShadow: "0 0 16px rgba(56, 189, 248, 0.4)",
                  },
                }}
              >
                <PointerIcon active={isOpen} />
                <span>{item.shortLabel}</span>
              </Box>
            );
          })}
        </Box>

        {/* Right Side: About Text + Full Detail Panel */}
        <Box sx={{ flex: 1, maxWidth: "620px", width: "100%" }}>
          <Typography
            className="about-reveal"
            sx={{
              color: "#38BDF8",
              fontSize: { xs: "0.75rem", sm: "0.85rem" },
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              mb: 0.8,
            }}
          >
            FRONTEND DEVELOPER • CREATOR OF TURBEX
          </Typography>

          <Typography
            component="h2"
            className="about-reveal"
            sx={{
              fontSize: { xs: "2rem", sm: "2.6rem", md: "3.1rem" },
              fontWeight: 500,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: "#F8FAFC",
              mb: 1.6,
            }}
          >
            About{" "}
            <Box component="span" sx={{ color: "#38BDF8", fontWeight: 600 }}>
              Me
            </Box>
          </Typography>

          <Typography
            className="about-reveal"
            sx={{
              color: "#F8FAFC",
              opacity: 0.88,
              fontSize: { xs: "0.92rem", sm: "1rem" },
              fontWeight: 400,
              lineHeight: 1.62,
              letterSpacing: "-0.01em",
              mb: 1.2,
            }}
          >
            I am Tahir Ali, a frontend developer focused on building clean,
            responsive, and practical web interfaces. My core stack includes
            HTML5, CSS3, JavaScript, and modern frameworks like React.js,
            Next.js, and Nuxt.js. I style interfaces with Bootstrap, Tailwind
            CSS, and Material UI, handle forms using Formik and Yup, manage
            state with Redux, and work on the backend with Node.js and
            Express.js.
          </Typography>

          <Typography
            className="about-reveal"
            sx={{
              color: "#F8FAFC",
              opacity: 0.75,
              fontSize: { xs: "0.92rem", sm: "1rem" },
              fontWeight: 400,
              lineHeight: 1.62,
              letterSpacing: "-0.01em",
              mb: 2.2,
            }}
          >
            Alongside frontend work, I am building Turbex—my own library and
            tooling project aimed at making development faster and more direct.
            I use Git and GitHub for version control and collaboration. I care
            about hands-on code, clear structure, and interfaces that feel fast
            and intentional rather than overcomplicated.
          </Typography>

          {/* Full Detail Panel */}
          <Box
            ref={detailRef}
            className="about-reveal"
            sx={{
              minHeight: "118px",
              px: 2.4,
              py: 1.8,
              mb: 2.4,
              borderRadius: "12px",
              bgcolor: activePoint
                ? "rgba(56, 189, 248, 0.07)"
                : "rgba(56, 189, 248, 0.02)",
              border: "1px solid",
              borderColor: activePoint
                ? "rgba(56, 189, 248, 0.55)"
                : "rgba(56, 189, 248, 0.18)",
              boxShadow: activePoint
                ? "0 10px 28px rgba(0, 0, 0, 0.35)"
                : "none",
              transition: "background-color 0.25s ease, border-color 0.25s ease",
            }}
          >
            {activePoint ? (
              <>
                <Stack
                  direction="row"
                  sx={{
                    mb: 0.7,
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#38BDF8",
                      fontSize: "1rem",
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {activePoint.num} — {activePoint.title}
                  </Typography>
                </Stack>
                <Typography
                  sx={{
                    color: "#F8FAFC",
                    opacity: 0.92,
                    fontSize: "0.94rem",
                    lineHeight: 1.65,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {activePoint.fullDetail}
                </Typography>
              </>
            ) : (
              <Typography
                sx={{
                  color: "#F8FAFC",
                  opacity: 0.68,
                  fontSize: "0.92rem",
                  lineHeight: 1.65,
                }}
              >
                Click any moving tag around the photo to open its full details here.
              </Typography>
            )}
          </Box>

          <Box className="about-reveal">
            <Button
              component={Link}
              to="/TurbexSystems"
              onClick={() => window.scrollTo(0, 0)}
              variant="contained"
              sx={{
                bgcolor: "#38BDF8",
                color: "#020911",
                fontWeight: 700,
                textTransform: "none",
                px: 2.8,
                py: 0.95,
                borderRadius: "8px",
                fontSize: "0.9rem",
                transition: "all 0.22s ease",
                "&:hover": {
                  bgcolor: "#0EA5E9",
                  color: "#FFFFFF",
                  transform: "translateY(-2px)",
                },
              }}
            >
              Explore Turbex
            </Button>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
}