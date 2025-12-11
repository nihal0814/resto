// src/pages/NotFoundPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Container } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ textAlign: 'center', mt: 10 }}>
      <Box sx={{ mb: 4 }}>
        <ErrorOutlineIcon sx={{ fontSize: 100, color: 'text.secondary', opacity: 0.5 }} />
      </Box>
      
      <Typography variant="h2" gutterBottom fontWeight="bold" color="primary">
        404
      </Typography>
      
      <Typography variant="h4" gutterBottom>
        Oops! Page not found.
      </Typography>
      
      <Button 
        variant="contained" 
        size="large" 
        onClick={() => navigate('/')}
        sx={{ borderRadius: 50, px: 4, mt: 2 }}
      >
        Go Back Home
      </Button>
    </Container>
  );
}

export default NotFoundPage;