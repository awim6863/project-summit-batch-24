import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "./themes/theme";
import Footer from "./components/Footer";

export default function Root(props) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Footer />
  </ThemeProvider>
  );
}
