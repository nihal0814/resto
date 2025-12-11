// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Theme Imports
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      {/* 1. BrowserRouter MUST come first (be the parent) */}
      <BrowserRouter>
      
        {/* 2. AuthProvider is INSIDE, so it can use useNavigate */}
        <AuthProvider>
        
          {/* 3. CartProvider is inside Auth (optional, but good practice) */}
          <CartProvider>
            <App />
          </CartProvider>
          
        </AuthProvider>
        
      </BrowserRouter>
      
    </ThemeProvider>
  </React.StrictMode>
);