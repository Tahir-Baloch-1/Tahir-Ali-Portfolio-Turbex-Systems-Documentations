import { Box, Stack, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Project", id: "project" },
  { label: "Library", id: "library" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");

  const handleScrollToSection = (id) => {
    setActiveSection(id);
    const target = document.getElementById(id);
    if (!target) return;

    const navbarHeight = 76;
    const targetPosition =
      target.getBoundingClientRect().top + window.scrollY - navbarHeight;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;

      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Stack
      component="header"
      direction="row"
      // FIX 1: alignItems aur justifyContent ko sx ke andar dala
      sx={{
        width: "100%",
        px: { xs: 3, md: 10 },
        py: 2.2,
        bgcolor: "#020911",
        color: "#F8FAFC",
        borderBottom: "1px solid rgba(56, 189, 248, 0.14)",
        position: "sticky",
        top: 0,
        zIndex: 20,
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Typography
        component="a"
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          handleScrollToSection("home");
        }}
        sx={{
          textDecoration: "none",
          color: "#F8FAFC",
          fontSize: { xs: "1.35rem", md: "1.6rem" },
          fontWeight: 800,
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
          cursor: "pointer",
          transition: "transform 0.2s ease",
          "&:hover": {
            transform: "translateY(-1px)",
          },
        }}
      >
        Tahir{" "}
        <Box component="span" sx={{ color: "#38BDF8" }}>
          Ali
        </Box>
      </Typography>

      <Box sx={{ flexGrow: 1 }} />

      <Stack 
        direction="row" 
        spacing={3.5} 
        // FIX 2: yahan bhi alignItems ko sx ke andar dala
        sx={{ alignItems: "center" }}
      >
        {NAV_LINKS.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <Typography
              key={item.id}
              component="a"
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleScrollToSection(item.id);
              }}
              sx={{
                position: "relative",
                textDecoration: "none",
                cursor: "pointer",
                color: isActive ? "#38BDF8" : "#F8FAFC",
                opacity: isActive ? 1 : 0.85,
                fontSize: "0.95rem",
                fontWeight: isActive ? 600 : 500,
                letterSpacing: "-0.01em",
                py: 0.5,
                transition:
                  "color 0.22s ease, opacity 0.22s ease, transform 0.22s ease",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: isActive ? "100%" : "0%",
                  height: "2px",
                  bgcolor: "#38BDF8",
                  boxShadow: "0 0 10px rgba(56, 189, 248, 0.7)",
                  transition: "width 0.25s ease",
                },
                "&:hover": {
                  color: "#38BDF8",
                  opacity: 1,
                  transform: "translateY(-2px)",
                  "&::after": {
                    width: "100%",
                  },
                },
              }}
            >
              {item.label}
            </Typography>
          );
        })}
      </Stack>
    </Stack>
  );
};

export default Navbar;