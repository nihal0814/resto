// src/components/Layout.js
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

// MUI Imports
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import Container from '@mui/material/Container';
import Badge from '@mui/material/Badge';

// Import Footer
import Footer from './Footer'; 

function Layout({ children }) {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const { cartItemCount } = useCart();

  return (
    // We use a flexbox column with minHeight 100vh to force the footer to the bottom
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* 1. The Top Navigation Bar */}
      <AppBar position="static">
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            {/* Logo Icon */}
            <RestaurantMenuIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
            
            {/* Title / Logo Text */}
            <Typography
              variant="h6"
              noWrap
              component={Link}
              to="/"
              sx={{
                mr: 2,
                display: { xs: 'none', md: 'flex' },
                fontFamily: 'monospace',
                fontWeight: 700,
                letterSpacing: '.3rem',
                color: 'inherit',
                textDecoration: 'none',
                flexGrow: 1
              }}
            >
              FOODAPP
            </Typography>

            {/* Right Side Links */}
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              
              {/* Cart Button with Badge */}
              <IconButton 
                color="inherit" 
                onClick={() => navigate('/cart')}
                sx={{ marginRight: 2 }}
              >
                <Badge badgeContent={cartItemCount} color="error">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>

              {/* Login/Logout Logic */}
              {isAuthenticated ? (
                <>
                  <Button color="inherit" onClick={() => navigate('/my-orders')}>
                    My Orders
                  </Button>
                  <Button color="inherit" onClick={() => navigate('/profile')}>
                    Profile
                  </Button>
                  <Button color="inherit" variant="outlined" sx={{ ml: 1, borderColor: 'white' }} onClick={logout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button color="inherit" onClick={() => navigate('/login')}>
                    Login
                  </Button>
                  <Button color="inherit" onClick={() => navigate('/register')}>
                    Register
                  </Button>
                </>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* 2. The Main Page Content */}
      {/* flexGrow: 1 ensures this section takes up all available space, pushing Footer down */}
      <Box component="main" sx={{ flexGrow: 1, py: 4 }}>
        <Container maxWidth="lg">
          {children}
        </Container>
      </Box>

      {/* 3. The Footer */}
      <Footer />
    </Box>
  );
}

export default Layout;