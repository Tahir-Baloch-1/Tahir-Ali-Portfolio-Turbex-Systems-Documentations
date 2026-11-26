import { Box, Stack, Typography, IconButton, Drawer, List, ListItem, ListItemText } from "@mui/material";
import React, { useEffect, useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Project", id: "project" },
  { label: "Library", id: "library" },
  { label: "Contact", id: "contact" },
  { label: "Footer", id: "footer" }, // Footer ke liye bhi ek link add kiya
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScrollToSection = (id) => {
    setActiveSection(id);
    setMobileOpen(false); 
    const target = document.getElementById(id);
    if (!target) return;

    const navbarHeight = 76;
    const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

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
      sx={{
        width: "100%",
        px: { xs: 2, md: 10 },
        py: 2,
        bgcolor: "rgba(2, 9, 17, 0.9)",
        backdropFilter: "blur(10px)",
        color: "#F8FAFC",
        borderBottom: "1px solid rgba(56, 189, 248, 0.14)",
        // FIX: position fixed kar diya
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 100,
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Typography
        component="a"
        href="#home"
        onClick={(e) => { e.preventDefault(); handleScrollToSection("home"); }}
        sx={{
          textDecoration: "none", color: "#F8FAFC", fontSize: { xs: "1.3rem", md: "1.6rem" },
          fontWeight: 800, letterSpacing: "-0.02em", cursor: "pointer",
        }}
      >
        Tahir <Box component="span" sx={{ color: "#38BDF8" }}>Ali</Box>
      </Typography>

      {/* Desktop Menu */}
      <Stack 
        direction="row" 
        spacing={3.5} 
        sx={{ display: { xs: "none", md: "flex" }, alignItems: "center" }}
      >
        {NAV_LINKS.map((item) => (
          <Typography
            key={item.id}
            component="a"
            href={`#${item.id}`}
            onClick={(e) => { e.preventDefault(); handleScrollToSection(item.id); }}
            sx={{
              textDecoration: "none", cursor: "pointer",
              color: activeSection === item.id ? "#38BDF8" : "#F8FAFC",
              opacity: activeSection === item.id ? 1 : 0.85,
              fontSize: "0.95rem", fontWeight: activeSection === item.id ? 600 : 500,
              position: "relative", py: 0.5,
              "&::after": {
                content: '""', position: "absolute", left: 0, bottom: 0,
                width: activeSection === item.id ? "100%" : "0%", height: "2px",
                bgcolor: "#38BDF8", boxShadow: "0 0 10px rgba(56, 189, 248, 0.7)",
                transition: "width 0.25s ease",
              },
            }}
          >
            {item.label}
          </Typography>
        ))}
      </Stack>

      {/* Mobile Menu Button */}
      <IconButton sx={{ display: { xs: "flex", md: "none" }, color: "#38BDF8" }} onClick={() => setMobileOpen(true)}>
        <MenuIcon />
      </IconButton>

      {/* Mobile Drawer */}
      <Drawer 
        anchor="right" 
        open={mobileOpen} 
        onClose={() => setMobileOpen(false)} 
        PaperProps={{ 
          sx: { 
            bgcolor: "#020911", 
            width: "260px", 
            borderLeft: "1px solid rgba(56, 189, 248, 0.2)",
            boxShadow: "-10px 0 30px rgba(0,0,0,0.8)" 
          } 
        }}
      >
        <Box sx={{ p: 2, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
          <Typography sx={{ color: "#F8FAFC", fontWeight: 700, fontSize: "1.1rem", letterSpacing: "0.05em" }}>
            Menu
          </Typography>
          <IconButton onClick={() => setMobileOpen(false)} sx={{ color: "#F8FAFC" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ pt: 3, px: 2 }}>
          {NAV_LINKS.map((item) => (
            <ListItem 
              button 
              key={item.id} 
              onClick={() => handleScrollToSection(item.id)}
              sx={{
                mb: 1,
                borderRadius: "8px",
                bgcolor: activeSection === item.id ? "rgba(56, 189, 248, 0.1)" : "transparent",
                border: activeSection === item.id ? "1px solid rgba(56, 189, 248, 0.3)" : "1px solid transparent",
                transition: "all 0.2s ease",
                "&:hover": { bgcolor: "rgba(56, 189, 248, 0.05)" }
              }}
            >
              <ListItemText 
                primary={item.label} 
                primaryTypographyProps={{
                  sx: { 
                    color: activeSection === item.id ? "#38BDF8" : "#F8FAFC", 
                    textAlign: "center", 
                    fontWeight: 600,
                    fontSize: "1rem"
                  }
                }} 
              />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Stack>
  );
};

export default Navbar;