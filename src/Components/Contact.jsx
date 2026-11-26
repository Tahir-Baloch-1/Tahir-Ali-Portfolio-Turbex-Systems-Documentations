import React from "react";
import { Box, Container, Typography, TextField, Button, Stack, Paper } from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import SendIcon from "@mui/icons-material/Send";

// 1. Yup Validation Schema (Same as before)
const validationSchema = Yup.object({
  name: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .required("Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  subject: Yup.string()
    .min(5, "Subject must be at least 5 characters")
    .required("Subject is required"),
  message: Yup.string()
    .min(10, "Message must be at least 10 characters")
    .required("Message is required"),
});

const textFieldStyle = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "rgba(3, 7, 18, 0.6)",
    color: "#F8FAFC",
    borderRadius: "10px",
    transition: "all 0.3s ease",
    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.1)", borderWidth: "1.5px" },
    "&:hover fieldset": { borderColor: "rgba(56, 189, 248, 0.5)" },
    "&.Mui-focused fieldset": { borderColor: "#38BDF8", borderWidth: "2px" },
  },
  "& .MuiInputLabel-root": { color: "#94A3B8", fontWeight: 500 },
  "& .MuiInputLabel-root.Mui-focused": { color: "#38BDF8" },
  "& .MuiFormHelperText-root": { fontWeight: 600, fontSize: "0.75rem", mt: 1, ml: 0 },
};

export default function ContactPage() {
  // 2. Updated Submit Handler
  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    // Yahan hum Gmail ka link banayenge
    // Note: Aapko apna email address 'to' mein daalna hoga jahan aap message receive karna chahte hain.
    const myEmail = "ta7467892@gmail.com"; // <--- YAHAN APNA EMAIL DAALEIN
    
    // Subject aur Body ko URL ke liye encode karna zaroori hai (spaces aur special characters ke liye)
    const emailSubject = encodeURIComponent(values.subject);
    const emailBody = encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\n\nMessage:\n${values.message}`);

    // Gmail ka Special Compose URL
    // isme "to" (kisko bhejna hai), "su" (subject) aur "body" (message) set hota hai
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${myEmail}&su=${emailSubject}&body=${emailBody}`;

    // Nayi window kholna
    window.open(gmailUrl, "_blank");

    // Form ko reset karna aur loading state hatana
    resetForm();
    setSubmitting(false);
  };

  return (
    <Box
      sx={{
        bgcolor: "#020911",
        minHeight: "100vh",
        color: "#F8FAFC",
        display: "flex",
        alignItems: "center",
        py: { xs: 10, md: 12 },
        position: "relative",
        overflow: "hidden",
        backgroundImage: `radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.1) 0%, rgba(2, 9, 17, 0) 60%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.05) 0%, rgba(2, 9, 17, 0) 50%)`,
      }}
    >
      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        {/* Header Section */}
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography sx={{ color: "#38BDF8", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", mb: 2 }}>
            Get in Touch
          </Typography>
          <Typography component="h2" sx={{ fontSize: { xs: "2.2rem", sm: "3rem" }, fontWeight: 700, letterSpacing: "-0.03em", mb: 2, lineHeight: 1.1 }}>
            Let's Build Something <Box component="span" sx={{ color: "#38BDF8" }}>Great</Box>
          </Typography>
          <Typography sx={{ color: "#94A3B8", maxWidth: "500px", mx: "auto", lineHeight: 1.7 }}>
            Have a project in mind, a question about my Turbex library, or just want to say hi? Drop a message below.
          </Typography>
        </Box>

        {/* Glassmorphism Form Card */}
        <Paper
          elevation={0}
          sx={{
            bgcolor: "rgba(17, 24, 39, 0.4)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255, 255, 255, 0.05)",
            borderRadius: "20px",
            p: { xs: 3, sm: 5 },
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
          }}
        >
          <Formik
            initialValues={{ name: "", email: "", subject: "", message: "" }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, errors, touched }) => (
              <Form>
                {/* Top Row: 3 Fields Side by Side */}
                <Stack direction={{ xs: "column", sm: "row" }} spacing={3} sx={{ mb: 3 }}>
                  <Box sx={{ flex: 1, width: "100%" }}>
                    <Field as={TextField} fullWidth name="name" label="Your Name" variant="outlined" error={touched.name && Boolean(errors.name)} helperText={touched.name && errors.name} sx={textFieldStyle} />
                  </Box>
                  <Box sx={{ flex: 1, width: "100%" }}>
                    <Field as={TextField} fullWidth name="email" label="Email Address" variant="outlined" error={touched.email && Boolean(errors.email)} helperText={touched.email && errors.email} sx={textFieldStyle} />
                  </Box>
                  <Box sx={{ flex: 1, width: "100%" }}>
                    <Field as={TextField} fullWidth name="subject" label="Subject" variant="outlined" error={touched.subject && Boolean(errors.subject)} helperText={touched.subject && errors.subject} sx={textFieldStyle} />
                  </Box>
                </Stack>

                {/* Bottom Row: Message Field (Full Width) */}
                <Box sx={{ mb: 4, width: "100%" }}>
                  <Field as={TextField} fullWidth multiline rows={5} name="message" label="Your Message" variant="outlined" error={touched.message && Boolean(errors.message)} helperText={touched.message && errors.message} sx={textFieldStyle} />
                </Box>

                {/* Submit Button */}
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Button
                    type="submit"
                    variant="contained"
                    disabled={isSubmitting}
                    endIcon={<SendIcon />}
                    sx={{
                      background: "linear-gradient(90deg, #38BDF8, #0EA5E9)",
                      color: "#020911",
                      fontWeight: 700,
                      textTransform: "none",
                      px: 5,
                      py: 1.5,
                      borderRadius: "10px",
                      fontSize: "1rem",
                      boxShadow: "0 4px 15px rgba(56, 189, 248, 0.3)",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        background: "linear-gradient(90deg, #0EA5E9, #38BDF8)",
                        transform: "translateY(-2px)",
                        boxShadow: "0 8px 25px rgba(56, 189, 248, 0.5)",
                      },
                      "&.Mui-disabled": { background: "#1E293B", color: "#64748B" },
                    }}
                  >
                    {isSubmitting ? "Opening Gmail..." : "Send Message"}
                  </Button>
                </Box>
              </Form>
            )}
          </Formik>
        </Paper>
      </Container>
    </Box>
  );
}