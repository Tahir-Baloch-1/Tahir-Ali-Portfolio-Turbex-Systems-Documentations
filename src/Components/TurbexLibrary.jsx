import React from "react";
import { Box, Typography, Stack, Button, Container } from "@mui/material";
import { Link } from "react-router";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BoltIcon from "@mui/icons-material/Bolt";
import ExtensionIcon from "@mui/icons-material/Extension";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import CodeCompareWindow from "../Components/CodeCompareWindow"; 

export default function TurbexTeaser() {
  return (
    <Box 
      component="section" 
      sx={{ 
        position: "relative", 
        py: { xs: 8, md: 10 }, 
        bgcolor: "#020911", 
        color: "#F8FAFC", 
        overflow: "hidden", 
        borderTop: "1px solid rgba(56, 189, 248, 0.1)", 
        borderBottom: "1px solid rgba(56, 189, 248, 0.1)", 
        backgroundImage: `radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.08) 0%, rgba(2, 9, 17, 0) 60%)` 
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: { xs: 4, md: 5 } }}>
          <Typography sx={{ color: "#38BDF8", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", mb: 1.5 }}>
            Personal Project
          </Typography>
          
          <Typography component="h2" sx={{ fontSize: { xs: "2rem", sm: "2.6rem", md: "3rem" }, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.1, mb: 2 }}>
            Turbex Systems <Box component="span" sx={{ color: "#38BDF8" }}>(.tbx)</Box>
          </Typography>
          
          <Typography sx={{ color: "#94A3B8", fontSize: { xs: "0.95rem", sm: "1.05rem" }, lineHeight: 1.7, maxWidth: "600px", mx: "auto", mb: 4 }}>
            A custom minimalist bundler and developer tooling ecosystem. Turbex introduces <strong>zero-import state</strong> using the <code style={{color: "#38BDF8"}}>va</code> keyword, context-aware event handling with <code style={{color: "#38BDF8"}}>cue</code>, and exact tag injection — making development feel like a walk in the park.
          </Typography>

          {/* FIX: Grid ki jagah Stack use kiya, koi 'item' error nahi aayega */}
          <Stack 
            direction="row" 
            spacing={1.5} 
            sx={{ justifyContent: "center", flexWrap: "wrap", gap: 1.5, mb: 5 }}
          >
            {[
              { icon: <BoltIcon fontSize="small" />, text: "Zero-Import State (va)" },
              { icon: <ExtensionIcon fontSize="small" />, text: "Context Events (cue)" },
              { icon: <AccountTreeIcon fontSize="small" />, text: "Tag Injection" },
            ].map((feature, idx) => (
              <Stack 
                key={idx}
                direction="row" 
                sx={{ 
                  alignItems: "center", 
                  gap: 0.8, 
                  px: 1.8, 
                  py: 0.8, 
                  borderRadius: "999px", 
                  bgcolor: "rgba(56, 189, 248, 0.08)", 
                  border: "1px solid rgba(56, 189, 248, 0.25)" 
                }}
              >
                <Box sx={{ color: "#38BDF8", display: "flex" }}>{feature.icon}</Box>
                <Typography sx={{ color: "#E2E8F0", fontSize: "0.8rem", fontWeight: 600 }}>{feature.text}</Typography>
              </Stack>
            ))}
          </Stack>
        </Box>

        <CodeCompareWindow />

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button 
            component={Link} 
            to="/TurbexSystems"  
            onClick={() => window.scrollTo(0, 0)} 
            variant="contained" 
            endIcon={<ArrowForwardIcon />} 
            sx={{ 
              bgcolor: "#38BDF8", 
              color: "#020911", 
              fontWeight: 700, 
              textTransform: "none", 
              px: 4, 
              py: 1.3, 
              borderRadius: "10px", 
              fontSize: "0.95rem", 
              transition: "all 0.25s ease", 
              "&:hover": { 
                bgcolor: "#0EA5E9", 
                transform: "translateY(-2px)", 
                boxShadow: "0 10px 25px rgba(56, 189, 248, 0.3)" 
              } 
            }}
          >
            Explore Full Documentation
          </Button>
        </Box>
      </Container>
    </Box>
  );
}