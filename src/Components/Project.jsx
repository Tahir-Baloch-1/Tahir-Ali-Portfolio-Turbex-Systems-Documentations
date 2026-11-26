import React, { useEffect, useRef, useState } from "react";
import { Box, Typography, Stack, Button, Modal, IconButton } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Aap apni images import karein
const PROJECTS = [
  {
    id: "01",
    title: "Turbex Library",
    category: "Frontend Tooling",
    year: "2024",
    tech: ["React", "JS", "GSAP"],
    description:
      "A personal frontend library and tooling project built to make everyday UI and syntax workflows faster, cleaner, and more direct without relying on bloated templates.",
    color: "#38BDF8",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    link: "/Turbex-library",
  },
  {
    id: "02",
    title: "Neural Dashboard",
    category: "Data Visualization",
    year: "2024",
    tech: ["Next.js", "Redux"],
    description:
      "A real-time analytics dashboard with dynamic charting, state persistence, and a modular widget system for monitoring live data streams.",
    color: "#A855F7",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    link: "#",
  },
  {
    id: "03",
    title: "Express Commerce",
    category: "Full Stack",
    year: "2023",
    tech: ["Node", "Express", "React"],
    description:
      "A full-stack e-commerce platform with authentication, cart management, order tracking, and a secure REST API backend.",
    color: "#34D399",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    link: "#",
  },
  {
    id: "04",
    title: "Form Engine",
    category: "Architecture",
    year: "2023",
    tech: ["Formik", "Yup"],
    description:
      "A dynamic form builder that generates validated forms from JSON schemas, with conditional logic and multi-step flows.",
    color: "#FACC15",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    link: "#",
  },
];

// Modal ke liye style
const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "90%", sm: 600, md: 800 },
  bgcolor: "#041222",
  border: "1px solid rgba(56, 189, 248, 0.3)",
  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
  borderRadius: "16px",
  overflow: "hidden",
  outline: "none",
};

export default function ProjectSection() {
  const sectionRef = useRef(null);
  const folderRefs = useRef([]);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(".project-header", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Folders Entrance
      folderRefs.current.forEach((folder, idx) => {
        if (!folder) return;
        gsap.from(folder, {
          y: 50,
          opacity: 0,
          duration: 0.6,
          delay: idx * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Hover Effect (Folder khulna)
  const handleMouseEnter = (idx) => {
    gsap.to(folderRefs.current[idx], {
      y: -10,
      scale: 1.02,
      duration: 0.3,
      ease: "power2.out",
      boxShadow: `0 20px 40px ${PROJECTS[idx].color}33`,
      borderColor: PROJECTS[idx].color,
    });
    
    // Andar ki image ko upar uthana (Folder open effect)
    gsap.to(`.folder-img-${idx}`, {
      y: -20,
      scale: 1.05,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (idx) => {
    gsap.to(folderRefs.current[idx], {
      y: 0,
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
      boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
      borderColor: "rgba(56, 189, 248, 0.15)",
    });
    
    gsap.to(`.folder-img-${idx}`, {
      y: 0,
      scale: 1,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  return (
    <Box
      ref={sectionRef}
      component="section"
      sx={{
        position: "relative",
        py: { xs: 8, md: 10 },
        bgcolor: "#020911",
        color: "#F8FAFC",
        backgroundImage: `radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.08) 0%, rgba(2, 9, 17, 0) 50%)`,
      }}
    >
      <Box sx={{ maxWidth: "1000px", mx: "auto", px: { xs: 3, sm: 5 } }}>
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 6, md: 8 } }}>
          <Typography
            className="project-header"
            sx={{
              color: "#38BDF8",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              mb: 1,
            }}
          >
            Portfolio
          </Typography>
          <Typography
            className="project-header"
            component="h2"
            sx={{
              fontSize: { xs: "2.2rem", sm: "2.8rem" },
              fontWeight: 500,
              letterSpacing: "-0.02em",
              color: "#F8FAFC",
            }}
          >
            Featured{" "}
            <Box component="span" sx={{ color: "#38BDF8", fontWeight: 600 }}>
              Projects
            </Box>
          </Typography>
        </Box>

        {/* Compact Grid - 2x2 */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: { xs: 4, sm: 5 },
          }}
        >
          {PROJECTS.map((project, idx) => (
            <Box
              key={project.id}
              ref={(el) => (folderRefs.current[idx] = el)}
              onMouseEnter={() => handleMouseEnter(idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              onClick={() => setSelectedProject(project)}
              sx={{
                position: "relative",
                borderRadius: "16px",
                bgcolor: "rgba(4, 18, 34, 0.6)",
                border: "1px solid rgba(56, 189, 248, 0.15)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                overflow: "hidden",
                cursor: "pointer",
                height: "260px",
                display: "flex",
                flexDirection: "column",
                transition: "border-color 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              {/* Folder Tab (Top part) */}
              <Box
                sx={{
                  px: 2,
                  py: 1.5,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: `1px solid ${project.color}22`,
                  bgcolor: "rgba(2, 9, 17, 0.4)",
                  zIndex: 3,
                }}
              >
                <Stack direction="row" alignItems="center" gap={1}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: project.color,
                      boxShadow: `0 0 10px ${project.color}`,
                    }}
                  />
                  <Typography
                    sx={{
                      color: project.color,
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {project.category}
                  </Typography>
                </Stack>
                <Typography sx={{ color: "#64748B", fontSize: "0.65rem", fontWeight: 600 }}>
                  {project.year}
                </Typography>
              </Box>

              {/* Image Area (Jo hover pe upar uthega) */}
              <Box
                sx={{
                  flex: 1,
                  position: "relative",
                  overflow: "hidden",
                  p: 1.5,
                  display: "flex",
                  alignItems: "flex-end",
                }}
              >
                {/* Background Image */}
                <Box
                  className={`folder-img-${idx}`}
                  component="img"
                  src={project.image}
                  alt={project.title}
                  sx={{
                    position: "absolute",
                    inset: 1.5,
                    width: "calc(100% - 24px)",
                    height: "calc(100% - 24px)",
                    objectFit: "cover",
                    borderRadius: "8px",
                    opacity: 0.4,
                    transition: "opacity 0.3s ease",
                  }}
                />
                
                {/* Gradient Overlay for Text */}
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, #020911 0%, transparent 80%)",
                    zIndex: 1,
                  }}
                />

                {/* Text Content */}
                <Box sx={{ position: "relative", zIndex: 2, width: "100%" }}>
                  <Typography
                    sx={{
                      fontSize: { xs: "1.4rem", sm: "1.6rem" },
                      fontWeight: 700,
                      color: "#F8FAFC",
                      lineHeight: 1.2,
                      mb: 0.5,
                    }}
                  >
                    {project.title}
                  </Typography>
                  
                  <Stack direction="row" spacing={1} flexWrap="wrap" gap={0.5}>
                    {project.tech.map((t) => (
                      <Typography
                        key={t}
                        sx={{
                          fontSize: "0.65rem",
                          color: project.color,
                          fontWeight: 600,
                          px: 1,
                          py: 0.3,
                          borderRadius: "4px",
                          bgcolor: `${project.color}15`,
                          border: `1px solid ${project.color}33`,
                        }}
                      >
                        {t}
                      </Typography>
                    ))}
                  </Stack>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* --- MODAL FOR FULL DETAILS --- */}
      <Modal
        open={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        aria-labelledby="project-modal-title"
        sx={{ backdropFilter: "blur(8px)" }}
      >
        <Box sx={modalStyle}>
          {selectedProject && (
            <>
              {/* Modal Image Header */}
              <Box sx={{ position: "relative", height: { xs: 200, sm: 280 } }}>
                <Box
                  component="img"
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  sx={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8 }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(to top, #041222 0%, rgba(4,18,34,0.4) 100%)`,
                  }}
                />
                
                {/* Close Button */}
                <IconButton
                  onClick={() => setSelectedProject(null)}
                  sx={{
                    position: "absolute",
                    top: 12,
                    right: 12,
                    color: "#fff",
                    bgcolor: "rgba(0,0,0,0.5)",
                    "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
                    zIndex: 5,
                  }}
                >
                  ✕
                </IconButton>

                {/* Title inside image */}
                <Box sx={{ position: "absolute", bottom: 16, left: 24, right: 24, zIndex: 5 }}>
                   <Typography sx={{ color: selectedProject.color, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em", mb: 0.5 }}>
                      {selectedProject.category} • {selectedProject.year}
                   </Typography>
                   <Typography id="project-modal-title" component="h3" sx={{ fontSize: { xs: "1.6rem", sm: "2rem" }, fontWeight: 700, color: "#fff" }}>
                      {selectedProject.title}
                   </Typography>
                </Box>
              </Box>

              {/* Modal Body */}
              <Box sx={{ p: { xs: 3, sm: 4 } }}>
                <Typography sx={{ color: "#94A3B8", fontSize: "0.95rem", lineHeight: 1.7, mb: 3 }}>
                  {selectedProject.description}
                </Typography>

                <Typography sx={{ color: "#64748B", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", mb: 1 }}>
                  Technologies Used
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" gap={1} sx={{ mb: 4 }}>
                  {selectedProject.tech.map((t) => (
                    <Box
                      key={t}
                      sx={{
                        px: 1.5,
                        py: 0.6,
                        borderRadius: "6px",
                        bgcolor: `${selectedProject.color}12`,
                        border: `1px solid ${selectedProject.color}44`,
                      }}
                    >
                      <Typography sx={{ color: selectedProject.color, fontSize: "0.75rem", fontWeight: 600 }}>
                        {t}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Button
                  component="a"
                  href={selectedProject.link}
                  target="_blank"
                  variant="contained"
                  fullWidth
                  sx={{
                    bgcolor: selectedProject.color,
                    color: "#020911",
                    fontWeight: 700,
                    textTransform: "none",
                    py: 1.2,
                    borderRadius: "8px",
                    fontSize: "0.9rem",
                    "&:hover": {
                      bgcolor: selectedProject.color,
                      filter: "brightness(1.1)",
                    },
                  }}
                >
                  View Live Project →
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Modal>
    </Box>
  );
}