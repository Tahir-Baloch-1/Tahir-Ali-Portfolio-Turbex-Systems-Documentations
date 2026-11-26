import React from "react";
import { Box, Typography, Stack, Container, Divider } from "@mui/material";
import { Link } from "react-router";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmailIcon from "@mui/icons-material/Email";

export default function Footer() {
  return (
    <Box
      id="footer"
      component="footer"
      sx={{
        bgcolor: "#020911",
        borderTop: "1px solid rgba(56, 189, 248, 0.1)",
        pt: 8,
        pb: 4,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "center", md: "flex-start" },
            gap: 6,
            mb: 6,
          }}
        >
          {/* Left Side: Brand & Tagline */}
          <Box sx={{ maxWidth: "350px", textAlign: { xs: "center", md: "left" } }}>
            <Typography
              sx={{
                fontSize: "1.8rem",
                fontWeight: 800,
                color: "#F8FAFC",
                letterSpacing: "-0.02em",
                mb: 1.5,
              }}
            >
              Tahir <Box component="span" sx={{ color: "#38BDF8" }}>Ali</Box>
            </Typography>
            <Typography sx={{ color: "#94A3B8", fontSize: "0.9rem", lineHeight: 1.7 }}>
              Frontend Developer & Creator of Turbex Systems. I build clean, responsive, and high-performance web interfaces.
            </Typography>
          </Box>

          {/* Middle: Quick Links */}
          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography sx={{ color: "#F8FAFC", fontWeight: 700, mb: 2, letterSpacing: "0.05em" }}>
              Quick Links
            </Typography>
            <Stack spacing={1.5}>
              {["Home", "About", "Skills", "Projects"].map((item) => (
                <Typography
                  key={item}
                  component={Link}
                  to={`/#${item.toLowerCase()}`}
                  sx={{
                    color: "#94A3B8",
                    textDecoration: "none",
                    fontSize: "0.9rem",
                    transition: "color 0.2s ease",
                    "&:hover": { color: "#38BDF8" },
                  }}
                >
                  {item}
                </Typography>
              ))}
            </Stack>
          </Box>

          {/* Right Side: Socials */}
          <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography sx={{ color: "#F8FAFC", fontWeight: 700, mb: 2, letterSpacing: "0.05em" }}>
              Connect
            </Typography>
            {/* FIX: justifyContent ko sx ke andar dala */}
            <Stack 
              direction="row" 
              spacing={2} 
              sx={{ justifyContent: { xs: "center", md: "flex-start" } }}
            >
              {[
                { icon: <GitHubIcon />, link: "https://github.com/Tahir-Baloch-1" },
                { icon: <LinkedInIcon />, link: "https://www.linkedin.com/in/tahir-ali-87b711383/" },
                { icon: <TwitterIcon />, link: "#" },
                { icon: <EmailIcon />, link: "mailto:ta7467892@gmail.com" },
              ].map((social, idx) => (
                <Box
                  key={idx}
                  component="a"
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: "rgba(56, 189, 248, 0.05)",
                    border: "1px solid rgba(56, 189, 248, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#38BDF8",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "rgba(56, 189, 248, 0.15)",
                      borderColor: "#38BDF8",
                      transform: "translateY(-3px)",
                      boxShadow: "0 5px 15px rgba(56, 189, 248, 0.2)",
                    },
                  }}
                >
                  {social.icon}
                </Box>
              ))}
            </Stack>
          </Box>
        </Box>

        {/* Divider */}
        <Divider sx={{ borderColor: "rgba(255,255,255,0.05)", mb: 3 }} />

        {/* Bottom Copyright */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography sx={{ color: "#64748B", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} Tahir Ali. All rights reserved.
          </Typography>
          <Typography sx={{ color: "#64748B", fontSize: "0.8rem" }}>
            Built with <Box component="span" sx={{ color: "#38BDF8" }}>React</Box> & <Box component="span" sx={{ color: "#38BDF8" }}>Turbex</Box>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}