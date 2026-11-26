import React, { useState } from "react";
import { Box, Typography, Stack, IconButton, Tooltip } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

const CopyButton = ({ text }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <Tooltip title={copied ? "Copied!" : "Copy code"}>
      <IconButton
        onClick={handleCopy}
        size="small"
        sx={{ color: copied ? "#34D399" : "#94A3B8", bgcolor: "rgba(255,255,255,0.05)", "&:hover": { bgcolor: "rgba(255,255,255,0.1)" } }}
      >
        {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
      </IconButton>
    </Tooltip>
  );
};

const CodeWindow = ({ title, filename, language, code, accentColor, isTurbex }) => (
  <Box sx={{ 
    bgcolor: "#1E1E1E", 
    borderRadius: "12px", 
    border: "1px solid #333", 
    overflow: "hidden", 
    display: "flex",
    flexDirection: "column",
    width: "100%", 
    boxShadow: isTurbex ? `0 15px 40px ${accentColor}33` : "0 10px 30px rgba(0,0,0,0.5)" 
  }}>
    {/* Header */}
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 1.2, bgcolor: "#252526", borderBottom: "1px solid #1E1E1E", flexShrink: 0 }}>
      <Stack direction="row" sx={{ alignItems: "center", gap: 1.5 }}>
        <Stack direction="row" sx={{ gap: 0.7 }}>
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#FF5F56" }} />
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#FFBD2E" }} />
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#27C93F" }} />
        </Stack>
        <Typography sx={{ color: "#CCCCCC", fontSize: "0.8rem", fontWeight: 500, whiteSpace: "nowrap" }}>{title}</Typography>
      </Stack>
      <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
        <CopyButton text={code} />
      </Stack>
    </Box>

    {/* Code Area - Horizontal Scroll Fixed */}
    <Box sx={{ 
      position: "relative", 
      width: "100%", 
      overflowX: "auto", // Yahan horizontal scroll aayega
      overflowY: "auto", 
      maxHeight: { xs: "300px", md: "420px" },
      // Custom scrollbar styling
      "&::-webkit-scrollbar": {
        height: "8px",
        width: "8px",
      },
      "&::-webkit-scrollbar-track": {
        background: "#1E1E1E",
      },
      "&::-webkit-scrollbar-thumb": {
        background: "#4B5563",
        borderRadius: "4px",
        "&:hover": { background: "#64748B" }
      }
    }}>
      <SyntaxHighlighter 
        language={language} 
        style={vscDarkPlus} 
        customStyle={{ 
          margin: 0, 
          background: "#1E1E1E", 
          fontSize: "0.75rem", 
          lineHeight: 1.5,
          padding: "1rem",
          // Yahan width set ki taaki content cut na ho
          minWidth: "max-content", 
        }} 
        showLineNumbers 
        wrapLongLines={false} // Scroll wala tareeqa, isliye wrap false
        lineNumberStyle={{ color: "#4B5563", minWidth: "2em", paddingRight: "1em" }}
      >
        {code}
      </SyntaxHighlighter>
    </Box>

    {/* Footer */}
    <Box sx={{ px: 2, py: 0.8, bgcolor: "#007ACC", display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0 }}>
      <Typography sx={{ color: "#fff", fontSize: "0.7rem", fontWeight: 500 }}>{isTurbex ? "Turbex Engine v0.1" : "React v18"}</Typography>
      <Typography sx={{ color: "#fff", fontSize: "0.7rem", fontWeight: 500 }}>{language.toUpperCase()}</Typography>
    </Box>
  </Box>
);

export default function CodeCompareWindow() {
  const reactCode = `import React, { useState } from 'react';
import Header from './Header.tbx';

export default function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <Header />
      <h1>Count: {count}</h1>
      <button onClick={handleIncrement}>Add</button>
    </div>
  );
}`;

  const tbxCode = `va useState(count, setCount, 0, va wfn = count +1);
va Counter = () => {
  return (
    <Header/>
    <h1>Count: {count}</h1>
    <button cue={wfn}>Add</button>
  )
}`;

  return (
    <Box sx={{ py: { xs: 4, md: 8 }, px: { xs: 0, md: 4 }, width: "100%" }}>
      <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 }, px: 2 }}>
        <Typography sx={{ color: "#38BDF8", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", mb: 1.5 }}>Live Comparison</Typography>
        <Typography component="h2" sx={{ fontSize: { xs: "1.5rem", sm: "2.4rem", md: "2.8rem" }, fontWeight: 600, letterSpacing: "-0.03em", color: "#F8FAFC" }}>React vs. Turbex</Typography>
      </Box>
      
      {/* Grid Layout */}
      <Box sx={{ 
        display: "grid", 
        gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, 
        gap: 3, 
        maxWidth: "1200px", 
        mx: "auto",
        px: { xs: 2, md: 0 } 
      }}>
        <Box sx={{overflowX: "auto"}}>
          <Typography sx={{ color: "#F87171", fontWeight: 700, mb: 1.5, ml: 1, fontSize: "0.85rem", letterSpacing: "0.05em" }}>Standard React (Boilerplate)</Typography>
          <CodeWindow title="Counter.jsx" filename="React" language="javascript" code={reactCode} accentColor="#F87171" isTurbex={false} />
        </Box>
        <Box sx={{overflowX: "auto"}}>
          <Typography sx={{ color: "#34D399", fontWeight: 700, mb: 1.5, ml: 1, fontSize: "0.85rem", letterSpacing: "0.05em" }}>Turbex (.tbx) (Clean)</Typography>
          <CodeWindow title="Counter.tbx" filename="Turbex" language="javascript" code={tbxCode} accentColor="#34D399" isTurbex={true} />
        </Box>
      </Box>
      
      <Box sx={{overflowX: "auto", mt: 5, p: 2.5, maxWidth: "1200px", mx: "auto", bgcolor: "rgba(56, 189, 248, 0.05)", borderRadius: "12px", border: "1px dashed rgba(56, 189, 248, 0.3)", display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: "center", justifyContent: "space-between", gap: 2, mx: { xs: 2, md: "auto" } }}>
        <Box>
          <Typography sx={{ color: "#38BDF8", fontWeight: 700, mb: 0.5 }}>The Turbex Advantage</Typography>
          <Typography sx={{ color: "#94A3B8", fontSize: "0.9rem" }}>Turbex cuts down boilerplate by over 60%. No imports, no manual state binding.</Typography>
        </Box>
      </Box>
    </Box>
  );
}