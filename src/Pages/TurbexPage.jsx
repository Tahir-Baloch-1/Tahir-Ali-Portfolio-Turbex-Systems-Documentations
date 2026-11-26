import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Stack,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Divider,
  useTheme,
  useMediaQuery,
  IconButton,
} from "@mui/material";
import { Link } from "react-router";
import CodeIcon from "@mui/icons-material/Code";
import ExtensionIcon from "@mui/icons-material/Extension";
import BoltIcon from "@mui/icons-material/Bolt";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import TerminalIcon from "@mui/icons-material/Terminal";
import HomeIcon from "@mui/icons-material/Home";
import CodeCompareWindow from "../Components/CodeCompareWindow";

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "innovations", label: "Innovations" },
  { id: "comparison", label: "Live Comparison" },
  { id: "compilation", label: "Compilation Map" },
  { id: "demos", label: "Mini Demos" },
  { id: "roadmap", label: "Roadmap" },
];

export default function TurbexPage() {
  const [tabValue, setTabValue] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleTabChange = (event, newValue) => setTabValue(newValue);

  useEffect(() => {
    const handleScroll = () => {
      const sections = SECTIONS.map((s) => document.getElementById(s.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <Box sx={{ bgcolor: "#030712", minHeight: "100vh", color: "#F8FAFC" }}>
      {/* ================= TOP NAVBAR ================= */}
      <Box sx={{ position: "sticky", top: 0, zIndex: 100, bgcolor: "rgba(3, 7, 18, 0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", py: 1.5 }}>
            <Typography sx={{ fontWeight: 800, fontSize: "1.2rem", letterSpacing: "-0.02em", color: "#F8FAFC" }}>
              Turbex <Box component="span" sx={{ color: "#38BDF8" }}>Docs</Box>
            </Typography>
            <Button 
              component={Link} to="/" startIcon={<HomeIcon />} 
              sx={{ color: "#94A3B8", textTransform: "none", fontWeight: 600, "&:hover": { color: "#38BDF8", bgcolor: "rgba(56,189,248,0.1)" }, display: { xs: "none", sm: "flex" } }}
            >
              Back to Portfolio
            </Button>
            <IconButton component={Link} to="/" sx={{ display: { xs: "flex", sm: "none" }, color: "#94A3B8" }}>
              <HomeIcon />
            </IconButton>
          </Box>
        </Container>
      </Box>

      {/* ================= HERO SECTION ================= */}
      <Box id="overview" sx={{ pt: { xs: 8, md: 12 }, pb: { xs: 6, md: 8 }, px: 2, position: "relative", overflow: "hidden" }}>
        <Box sx={{ position: "absolute", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "800px", height: "60%", background: "radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(3, 7, 18, 0) 70%)", zIndex: 0, pointerEvents: "none" }} />
        
        <Container maxWidth="md" sx={{ position: "relative", zIndex: 1, textAlign: "center" }}>
          <Chip label="v0.1.0 Beta" size="small" sx={{ bgcolor: "rgba(56, 189, 248, 0.1)", color: "#38BDF8", fontWeight: 600, mb: 3, border: "1px solid rgba(56, 189, 248, 0.3)" }} />
          <Typography variant="h1" sx={{ fontSize: { xs: "2rem", sm: "3.5rem", md: "4.5rem" }, fontWeight: 800, letterSpacing: "-0.04em", mb: 2, lineHeight: 1.1 }}>
            Build faster with <br />
            <Box component="span" sx={{ background: "linear-gradient(90deg, #38BDF8, #A855F7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Turbex Systems
            </Box>
          </Typography>
          <Typography sx={{ color: "#94A3B8", fontSize: { xs: "0.95rem", md: "1.15rem" }, lineHeight: 1.7, maxWidth: "600px", mx: "auto", mb: 4 }}>
            The minimalist bundler and transpiler that eliminates React boilerplate. Zero-import state, context-aware events, and exact tag injection.
          </Typography>
        </Container>
      </Box>

      {/* ================= MAIN LAYOUT ================= */}
      <Container maxWidth="lg" sx={{ pb: 10 }}>
        <Grid container spacing={{ xs: 0, md: 4 }}>
          
          {/* --- LEFT SIDEBAR (Desktop) --- */}
          {!isMobile && (
            <Grid md={3}>
              <Box sx={{ position: "sticky", top: "90px", pt: 2 }}>
                <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#64748B", letterSpacing: "0.1em", textTransform: "uppercase", mb: 2, px: 2 }}>
                  On this page
                </Typography>
                <Stack spacing={0.5}>
                  {SECTIONS.map((section) => (
                    <Box
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      sx={{
                        px: 2, py: 1, cursor: "pointer", borderRadius: "6px",
                        color: activeSection === section.id ? "#38BDF8" : "#94A3B8",
                        bgcolor: activeSection === section.id ? "rgba(56, 189, 248, 0.08)" : "transparent",
                        fontWeight: activeSection === section.id ? 600 : 500,
                        fontSize: "0.9rem", transition: "all 0.2s ease",
                        "&:hover": { color: "#F8FAFC", bgcolor: "rgba(255,255,255,0.05)" },
                      }}
                    >
                      {section.label}
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Grid>
          )}

          {/* --- RIGHT CONTENT --- */}
          <Grid xs={12} md={9}>
            
            {/* Mobile Navigation */}
            {isMobile && (
              <Box sx={{ mb: 4, display: "flex", overflowX: "auto", gap: 1, pb: 1, px: 2 }}>
                {SECTIONS.map((section) => (
                  <Chip
                    key={section.id}
                    label={section.label}
                    onClick={() => scrollToSection(section.id)}
                    sx={{
                      bgcolor: activeSection === section.id ? "rgba(56, 189, 248, 0.15)" : "rgba(255,255,255,0.05)",
                      color: activeSection === section.id ? "#38BDF8" : "#94A3B8",
                      border: "1px solid",
                      borderColor: activeSection === section.id ? "#38BDF8" : "transparent",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                    }}
                  />
                ))}
              </Box>
            )}

            {/* ================= INNOVATIONS (Fixed Grid Item) ================= */}
            <Box id="innovations" sx={{ mb: 10, scrollMarginTop: "100px", px: { xs: 2, md: 0 } }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.5rem", md: "2rem" } }}>Signature Innovations</Typography>
              <Typography sx={{ color: "#94A3B8", mb: 4 }}>Four core features that redefine the developer experience.</Typography>
              
              <Grid container spacing={2}>
                {[
                  { icon: <BoltIcon sx={{ color: "#FACC15", fontSize: 28 }} />, title: "Zero-Import State", code: "va useState(val, setFn, init)", desc: "Declare reactive state using the va keyword. No manual hook imports needed." },
                  { icon: <ExtensionIcon sx={{ color: "#38BDF8", fontSize: 28 }} />, title: "Context Event Cue", code: "cue={handler}", desc: "An event attribute that adapts across click, input, and change automatically." },
                  { icon: <AccountTreeIcon sx={{ color: "#34D399", fontSize: 28 }} />, title: "Tag Injection", code: "<FileName/>", desc: "Registry-based resolution injects .tbx code exactly where the tag is placed." },
                  { icon: <CodeIcon sx={{ color: "#A855F7", fontSize: 28 }} />, title: "VS Code Support", code: "HoverProvider", desc: "Real-time hover cards, examples, and syntax support inside your editor." },
                ].map((item, idx) => (
                  <Grid xs={12} sm={6} key={idx}> {/* FIX: 'item' prop hataya */}
                    <Card sx={{ bgcolor: "#0B1120", border: "1px solid #1F2937", borderRadius: "12px", height: "100%", transition: "border-color 0.2s", "&:hover": { borderColor: "#38BDF8" } }}>
                      <CardContent sx={{ p: 3 }}>
                        <Box sx={{ mb: 2 }}>{item.icon}</Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, fontSize: "1.05rem" }}>{item.title}</Typography>
                        <Box sx={{ display: "inline-block", bgcolor: "#030712", px: 1.5, py: 0.5, borderRadius: "6px", fontFamily: "monospace", fontSize: "0.75rem", color: "#38BDF8", mb: 2, border: "1px solid #1F2937" }}>
                          {item.code}
                        </Box>
                        <Typography sx={{ color: "#94A3B8", fontSize: "0.9rem", lineHeight: 1.6 }}>{item.desc}</Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 10, mx: { xs: 2, md: 0 } }} />

            {/* ================= LIVE COMPARISON ================= */}
            <Box id="comparison" sx={{ mb: 10, scrollMarginTop: "100px", px: { xs: 2, md: 0 } }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.5rem", md: "2rem" } }}>Live Comparison</Typography>
              <Typography sx={{ color: "#94A3B8", mb: 4 }}>See exactly how Turbex cuts down boilerplate compared to standard React.</Typography>
              <Box sx={{ borderRadius: "12px", overflow: "hidden", border: "1px solid #1F2937" }}>
                <CodeCompareWindow />
              </Box>
            </Box>

            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 10, mx: { xs: 2, md: 0 } }} />

            {/* ================= COMPILATION MAPPING ================= */}
            <Box id="compilation" sx={{ mb: 10, scrollMarginTop: "100px", px: { xs: 2, md: 0 } }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.5rem", md: "2rem" } }}>Compilation Mapping</Typography>
              <Typography sx={{ color: "#94A3B8", mb: 4 }}>How Turbex transpiles down to native JavaScript.</Typography>
              
              <TableContainer component={Paper} sx={{ bgcolor: "#0B1120", borderRadius: "12px", border: "1px solid #1F2937", boxShadow: "none", overflowX: "auto" }}>
                <Table sx={{ minWidth: 500 }}>
                  <TableHead sx={{ bgcolor: "rgba(255,255,255,0.02)" }}>
                    <TableRow>
                      <TableCell sx={{ color: "#F8FAFC", fontWeight: 700, borderBottom: "1px solid #1F2937" }}>Feature</TableCell>
                      <TableCell sx={{ color: "#38BDF8", fontWeight: 700, borderBottom: "1px solid #1F2937" }}>Turbex (.tbx)</TableCell>
                      <TableCell sx={{ color: "#94A3B8", fontWeight: 700, borderBottom: "1px solid #1F2937" }}>Compiled JS</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {[
                      { f: "Zero-Import State", t: "va useState(x, setX, 0);", j: "const [x, setX] = useState(0);" },
                      { f: "Function Declaration", t: "va add = () => { ... }", j: "function add() { ... }" },
                      { f: "Context Event Cue", t: "&lt;input cue={setX} /&gt;", j: "&lt;input onChange={(e) =&gt; setX(e.target.value)} /&gt;" },
                      { f: "Tag Injection", t: "&lt;Card/&gt;", j: "Inject Card.tbx at position" },
                    ].map((row, idx) => (
                      <TableRow key={idx} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
                        <TableCell sx={{ color: "#E2E8F0", fontWeight: 500, borderBottom: "1px solid #1F2937", whiteSpace: "nowrap" }}>{row.f}</TableCell>
                        <TableCell sx={{ color: "#38BDF8", fontFamily: "monospace", borderBottom: "1px solid #1F2937" }} dangerouslySetInnerHTML={{ __html: row.t }} />
                        <TableCell sx={{ color: "#94A3B8", fontFamily: "monospace", borderBottom: "1px solid #1F2937" }} dangerouslySetInnerHTML={{ __html: row.j }} />
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>

            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 10, mx: { xs: 2, md: 0 } }} />

            {/* ================= MINI DEMOS ================= */}
            <Box id="demos" sx={{ mb: 10, scrollMarginTop: "100px", px: { xs: 2, md: 0 } }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.5rem", md: "2rem" } }}>Mini Walkthroughs</Typography>
              <Typography sx={{ color: "#94A3B8", mb: 4 }}>See Turbex in action with these quick examples.</Typography>
              
              <Box sx={{ bgcolor: "#0B1120", borderRadius: "12px", border: "1px solid #1F2937", overflow: "hidden" }}>
                <Tabs value={tabValue} onChange={handleTabChange} variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile sx={{ borderBottom: "1px solid #1F2937", bgcolor: "rgba(255,255,255,0.02)", "& .MuiTab-root": { color: "#94A3B8", fontWeight: 600, textTransform: "none", py: 2, fontSize: "0.85rem", minWidth: "auto", px: 2 }, "& .Mui-selected": { color: "#38BDF8 !important" }, "& .MuiTabs-indicator": { bgcolor: "#38BDF8" } }}>
                  <Tab label="Counter" icon={<TerminalIcon fontSize="small" />} iconPosition="start" />
                  <Tab label="Input Greeter" icon={<TerminalIcon fontSize="small" />} iconPosition="start" />
                  <Tab label="Multi-File" icon={<TerminalIcon fontSize="small" />} iconPosition="start" />
                </Tabs>
                
                <Box sx={{ p: { xs: 2, md: 4 } }}>
                  {tabValue === 0 && (
                    <Grid container spacing={3}>
                      <Grid xs={12} sm={6}>
                        <Typography sx={{ color: "#F8FAFC", mb: 1.5, fontWeight: 600, fontSize: "0.9rem" }}>Separate Handler</Typography>
                        <Box sx={{ bgcolor: "#030712", borderRadius: "8px", p: 2, border: "1px solid #1F2937", overflowX: "auto", minHeight: "160px" }}>
                          <pre style={{ margin: 0, color: "#E2E8F0", fontFamily: "monospace", fontSize: "0.85rem", lineHeight: 1.6 }}>
{`va useState(count, setCount, 0);

va add = () => {
  setCount(count + 1);
}

<button cue={add}>Add</button>`}
                          </pre>
                        </Box>
                      </Grid>
                      <Grid xs={12} sm={6}>
                        <Typography sx={{ color: "#F8FAFC", mb: 1.5, fontWeight: 600, fontSize: "0.9rem" }}>Inline Arrow</Typography>
                        <Box sx={{ bgcolor: "#030712", borderRadius: "8px", p: 2, border: "1px solid #1F2937", overflowX: "auto", minHeight: "160px" }}>
                          <pre style={{ margin: 0, color: "#E2E8F0", fontFamily: "monospace", fontSize: "0.85rem", lineHeight: 1.6 }}>
{`va useState(count, setCount, 0);

<button cue={() => setCount(count + 1)}>
  Add
</button>`}
                          </pre>
                        </Box>
                      </Grid>
                    </Grid>
                  )}
                  {tabValue === 1 && (
                    <Grid container spacing={3}>
                      <Grid xs={12} sm={6}>
                        <Typography sx={{ color: "#F8FAFC", mb: 1.5, fontWeight: 600, fontSize: "0.9rem" }}>Input Binding</Typography>
                        <Box sx={{ bgcolor: "#030712", borderRadius: "8px", p: 2, border: "1px solid #1F2937", overflowX: "auto", minHeight: "120px" }}>
                          <pre style={{ margin: 0, color: "#E2E8F0", fontFamily: "monospace", fontSize: "0.85rem", lineHeight: 1.6 }}>
{`va useState(user, setUser, "Guest");

<input cue={setUser} />
<p>Hello, {user}!</p>`}
                          </pre>
                        </Box>
                      </Grid>
                      <Grid xs={12} sm={6} sx={{ display: "flex", alignItems: "center" }}>
                        <Typography sx={{ color: "#94A3B8", lineHeight: 1.7, fontSize: "0.9rem" }}>
                          No more <code style={{ color: "#F87171", bgcolor: "rgba(248, 113, 113, 0.1)", px: 0.5, borderRadius: "4px" }}>e.target.value</code> wrappers. The <code style={{ color: "#38BDF8", bgcolor: "rgba(56, 189, 248, 0.1)", px: 0.5, borderRadius: "4px" }}>cue</code> attribute automatically extracts the input value and passes it directly to your setter function.
                        </Typography>
                      </Grid>
                    </Grid>
                  )}
                  {tabValue === 2 && (
                    <Grid container spacing={3}>
                      <Grid xs={12} sm={6}>
                        <Typography sx={{ color: "#F8FAFC", mb: 1.5, fontWeight: 600, fontSize: "0.9rem" }}>Tag Injection</Typography>
                        <Box sx={{ bgcolor: "#030712", borderRadius: "8px", p: 2, border: "1px solid #1F2937", overflowX: "auto", minHeight: "160px" }}>
                          <pre style={{ margin: 0, color: "#E2E8F0", fontFamily: "monospace", fontSize: "0.85rem", lineHeight: 1.6 }}>
{`// No imports needed
va Dashboard = () => {
  return (
    <Navbar/>
    <StatsCard/>
    <Footer/>
  )
}`}
                          </pre>
                        </Box>
                      </Grid>
                      <Grid xs={12} sm={6} sx={{ display: "flex", alignItems: "center" }}>
                        <Typography sx={{ color: "#94A3B8", lineHeight: 1.7, fontSize: "0.9rem" }}>
                          Turbex uses a registry system. You don't need to write import statements. Just use <code style={{ color: "#38BDF8", bgcolor: "rgba(56, 189, 248, 0.1)", px: 0.5, borderRadius: "4px" }}>&lt;Navbar/&gt;</code> and the bundler will find and inject the component exactly at that position.
                        </Typography>
                      </Grid>
                    </Grid>
                  )}
                </Box>
              </Box>
            </Box>

            <Divider sx={{ borderColor: "rgba(255,255,255,0.08)", mb: 10, mx: { xs: 2, md: 0 } }} />

            {/* ================= ROADMAP ================= */}
            <Box id="roadmap" sx={{ mb: 6, scrollMarginTop: "100px", px: { xs: 2, md: 0 } }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, fontSize: { xs: "1.5rem", md: "2rem" } }}>Engineering Roadmap</Typography>
              <Typography sx={{ color: "#94A3B8", mb: 4 }}>The journey to a zero-boilerplate ecosystem.</Typography>
              
              <Stack spacing={2}>
                {[
                  { phase: "Phase 1", title: "Core Bundler", desc: "Recursive bundler, va-to-let transpiler, and .tbx VS Code icons.", status: "Completed", color: "#34D399" },
                  { phase: "Phase 2", title: "State & Events", desc: "va useState implementation, cue events, and tag registry.", status: "In Progress", color: "#FACC15" },
                  { phase: "Phase 3", title: "IDE & CLI", desc: "HoverProvider, IntelliSense, and a dedicated Turbex CLI.", status: "Planned", color: "#94A3B8" },
                ].map((item, idx) => (
                  <Box key={idx} sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "flex-start", sm: "center" }, gap: 2, p: 3, bgcolor: "#0B1120", borderRadius: "12px", border: "1px solid #1F2937" }}>
                    <Box sx={{ minWidth: 120, display: "flex", flexDirection: "column", gap: 1 }}>
                      <Typography sx={{ color: "#38BDF8", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.1em" }}>{item.phase}</Typography>
                      <Chip label={item.status} size="small" sx={{ bgcolor: `${item.color}15`, color: item.color, fontWeight: 600, borderRadius: "4px", height: 24, fontSize: "0.7rem", alignSelf: "flex-start" }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 700, color: "#F8FAFC", mb: 0.5 }}>{item.title}</Typography>
                      <Typography sx={{ color: "#94A3B8", fontSize: "0.9rem" }}>{item.desc}</Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Box>

          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}