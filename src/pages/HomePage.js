// src/pages/HomePage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// MUI Imports
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';

// Custom Style for the Hero Section
const heroStyle = {
  backgroundImage: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")',
  height: '500px',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  color: 'white',
  marginBottom: '40px',
  borderRadius: '0 0 20px 20px' // Rounded bottom corners
};

function HomePage() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  // 1. Fetch Restaurants on Load
  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/restaurants');
      setRestaurants(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 2. Handle Search Function
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      // If empty, reset to show all
      fetchRestaurants();
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/restaurants/search?q=${query}`);
      setRestaurants(res.data);
    } catch (err) {
      console.error(err);
      alert('Error searching');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* HERO SECTION */}
      <Box sx={heroStyle}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0,0,0,0.5)', textAlign: 'center' }}>
          Cravings? Fixed.
        </Typography>
        <Typography variant="h5" sx={{ mb: 4, opacity: 0.9, textAlign: 'center' }}>
          Order delivery from the best restaurants near you.
        </Typography>
        
        {/* Search Bar inside Hero */}
        <Paper
          component="form"
          onSubmit={handleSearch}
          sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: { xs: '90%', md: 400 }, borderRadius: 50 }}
        >
          <TextField
            sx={{ ml: 2, flex: 1, "& fieldset": { border: 'none' } }}
            placeholder="Search pizza, burger, sushi..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button 
            type="submit" 
            variant="contained" 
            sx={{ borderRadius: 50, px: 4, py: 1.5, m: 0.5 }}
          >
            Search
          </Button>
        </Paper>
      </Box>

      {/* RESTAURANT GRID */}
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>Top Restaurants</Typography>
        
        {loading ? (
          <Typography>Loading...</Typography>
        ) : (
          <Grid container spacing={4}>
            {restaurants.length === 0 && <Typography>No restaurants found.</Typography>}

            {restaurants.map((restaurant) => (
              <Grid item key={restaurant.id} xs={12} sm={6} md={4}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    transition: 'transform 0.2s',
                    '&:hover': {
                      transform: 'scale(1.02)',
                      boxShadow: '0 10px 20px rgba(0,0,0,0.12)'
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={restaurant.image_url || "https://source.unsplash.com/random?restaurant"}
                    alt={restaurant.name}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h5" component="h2" fontWeight="bold">
                      {restaurant.name}
                    </Typography>
                    <Chip label={restaurant.cuisine_type} color="primary" size="small" variant="outlined" sx={{ mb: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      {restaurant.address}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button 
                      fullWidth 
                      variant="contained" 
                      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                    >
                      View Menu
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </div>
  );
}

export default HomePage;