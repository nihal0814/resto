// src/components/Footer.js
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';

function Footer() {
  return (
    <Box component="footer" sx={{ py: 6, bgcolor: '#222', color: 'white', mt: 'auto' }}>
      <Container maxWidth="lg">
        <Typography variant="h6" align="center" gutterBottom>
          FoodApp
        </Typography>
        <Typography variant="subtitle1" align="center" component="p" sx={{ color: '#aaa' }}>
          Delicious meals delivered to your doorstep.
        </Typography>
        <Typography variant="body2" align="center" sx={{ color: '#777', mt: 2 }}>
          {'Copyright © '}
          <Link color="inherit" href="/">
            FoodApp Inc.
          </Link>{' '}
          {new Date().getFullYear()}
          {'.'}
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;