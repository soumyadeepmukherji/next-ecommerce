'use client'

import { ThemeProvider, createTheme } from "@mui/material/styles"
import CssBaseline  from "@mui/material/CssBaseline"

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1565C0',
    },
    secondary: {
      main: '#FF9800',
    },
    background: {
      default: '#F5F7FA',
    },
  },
  typography: {
    fontFamily: 'Arial, sans-serif',
  },
});

export default function ThemeRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}