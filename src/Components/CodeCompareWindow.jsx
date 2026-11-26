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
  <Box sx={{ bgcolor: "#1E1E1E", borderRadius: "12px", border: "1px solid #333", overflow: "hidden", boxShadow: isTurbex ? `0 15px 40px ${accentColor}33` : "0 10px 30px rgba(0,0,0,0.5)" }}>
    
    {/* Header Bar */}
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 1.2, bgcolor: "#252526", borderBottom: "1px solid #1E1E1E" }}>
      {/* FIX: Stack props moved to sx */}
      <Stack direction="row" sx={{ alignItems: "center", gap: 1.5 }}>
        <Stack direction="row" sx={{ gap: 0.7 }}>
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#FF5F56" }} />
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#FFBD2E" }} />
          <Box sx={{ width: 12, height: 12, borderRadius: "50%", bgcolor: "#27C93F" }} />
        </Stack>
        <Typography sx={{ color: "#CCCCCC", fontSize: "0.8rem", fontWeight: 500 }}>{title}</Typography>
      </Stack>
      
      {/* FIX: Stack props moved to sx */}
      <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
        <Typography sx={{ color: "#64748B", fontSize: "0.7rem", fontFamily: "monospace" }}>{filename}</Typography>
        <CopyButton text={code} />
      </Stack>
    </Box>

    {/* Code Area */}
    <Box sx={{ position: "relative", maxHeight: "420px", overflowY: "auto" }}>
      <SyntaxHighlighter language={language} style={vscDarkPlus} customStyle={{ margin: 0, padding: "1.5rem", background: "#1E1E1E", fontSize: "0.85rem", lineHeight: 1.7 }} showLineNumbers lineNumberStyle={{ color: "#4B5563", minWidth: "2.5em", paddingRight: "1em" }}>
        {code}
      </SyntaxHighlighter>
    </Box>

    {/* Footer Bar */}
    <Box sx={{ px: 2, py: 0.8, bgcolor: "#007ACC", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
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

  // Aapka naya Turbex Code
  const tbxCode = `va useState(count, setCount, 0, va wfn = count +1);
va Counter = () => {
  return (
    <Header/>
    <h1>Count: {count}</h1>
    <button cue={wfn}>Add</button>
  )
}`;

  return (
    <Box sx={{ py: { xs: 6, md: 8 }, px: { xs: 2, md: 4 } }}>
      <Box sx={{ textAlign: "center", mb: { xs: 5, md: 6 } }}>
        <Typography sx={{ color: "#38BDF8", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", mb: 1.5 }}>Live Comparison</Typography>
        <Typography component="h2" sx={{ fontSize: { xs: "1.8rem", sm: "2.4rem", md: "2.8rem" }, fontWeight: 600, letterSpacing: "-0.03em", color: "#F8FAFC" }}>React vs. Turbex</Typography>
      </Box>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 4, maxWidth: "1200px", mx: "auto" }}>
        <Box>
          <Typography sx={{ color: "#F87171", fontWeight: 700, mb: 1.5, ml: 1, fontSize: "0.85rem", letterSpacing: "0.05em" }}>Standard React (Boilerplate)</Typography>
          <CodeWindow title="Counter.jsx" filename="React" language="javascript" code={reactCode} accentColor="#F87171" isTurbex={false} />
        </Box>
        <Box>
          <Typography sx={{ color: "#34D399", fontWeight: 700, mb: 1.5, ml: 1, fontSize: "0.85rem", letterSpacing: "0.05em" }}>Turbex (.tbx) (Clean)</Typography>
          <CodeWindow title="Counter.tbx" filename="Turbex" language="javascript" code={tbxCode} accentColor="#34D399" isTurbex={true} />
        </Box>
      </Box>
      <Box sx={{ mt: 5, p: 2.5, maxWidth: "1200px", mx: "auto", bgcolor: "rgba(56, 189, 248, 0.05)", borderRadius: "12px", border: "1px dashed rgba(56, 189, 248, 0.3)", display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: "center", justifyContent: "space-between", gap: 2 }}>
        <Box>
          <Typography sx={{ color: "#38BDF8", fontWeight: 700, mb: 0.5 }}>The Turbex Advantage</Typography>
          <Typography sx={{ color: "#94A3B8", fontSize: "0.9rem" }}>Turbex cuts down boilerplate by over 60%. No imports, no manual state binding, no `e.target.value` wrappers.</Typography>
        </Box>
      </Box>
    </Box>
  );
}