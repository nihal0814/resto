// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF5722', // A vibrant orange-red (Deep Orange)
      contrastText: '#fff',
    },
    secondary: {
      main: '#2979FF', // A nice blue for accents
    },
    background: {
      default: '#f8f9fa', // Light grey background, easier on the eyes than pure white
    },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif', // Modern font
    h3: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none', // Stops buttons from being ALL CAPS
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12, // Rounder corners for a friendly look
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 30, // Pill-shaped buttons
          padding: '10px 24px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)', // Softer shadows
        },
      },
    },
  },
});

export default theme;