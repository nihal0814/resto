// src/pages/RestaurantPage.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

// MUI Imports
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import CircularProgress from '@mui/material/CircularProgress';
import Rating from '@mui/material/Rating'; // New Component
import TextField from '@mui/material/TextField';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';

function RestaurantPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { user, isAuthenticated } = useAuth();

  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Review Form State
  const [newRating, setNewRating] = useState(5);
  const [comment, setComment] = useState('');
  const [guestName, setGuestName] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch Restaurant
        const resData = await axios.get(`http://localhost:5000/api/restaurants/${id}`);
        setRestaurant(resData.data);
        
        // Fetch Reviews
        const resReviews = await axios.get(`http://localhost:5000/api/reviews/${id}`);
        setReviews(resReviews.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    const nameToSend = isAuthenticated ? user.name : guestName;
    
    if(!nameToSend) return alert("Please enter your name");

    try {
      await axios.post('http://localhost:5000/api/reviews', {
        restaurant_id: id,
        user_name: nameToSend,
        rating: newRating,
        comment
      });
      
      // Refresh reviews list
      const resReviews = await axios.get(`http://localhost:5000/api/reviews/${id}`);
      setReviews(resReviews.data);
      setComment('');
      setGuestName('');
      alert("Review added!");
    } catch (err) {
      alert("Error adding review");
    }
  };

  // Calculate Average Rating
  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length)
    : 0;

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (!restaurant) return <Typography variant="h5">Restaurant not found</Typography>;

  return (
    <Container sx={{ mb: 8 }}>
      {/* 1. Header Info */}
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          {restaurant.name}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1 }}>
            <Rating value={averageRating} precision={0.5} readOnly />
            <Typography>({reviews.length} reviews)</Typography>
        </Box>
        <Typography variant="h6" color="text.secondary" sx={{ mt: 1 }}>
          {restaurant.cuisine_type} • {restaurant.address}
        </Typography>
      </Box>

      {/* 2. Menu Section */}
      <Typography variant="h4" gutterBottom sx={{ borderBottom: '2px solid #eee' }}>Menu</Typography>
      <Grid container spacing={3} sx={{ mb: 6 }}>
        {restaurant.menu.map((item) => (
          <Grid item key={item.id} xs={12} sm={6} md={4}>
            <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <CardMedia component="img" height="180" image={item.image_url || "https://source.unsplash.com/random?food"} />
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="h6">{item.name}</Typography>
                    <Typography variant="h6" color="primary">${item.price}</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">{item.description}</Typography>
              </CardContent>
              <CardActions>
                <Button variant="contained" fullWidth startIcon={<AddShoppingCartIcon />} onClick={() => addToCart(item)}>
                  Add to Cart
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* 3. Reviews Section */}
      <Typography variant="h4" gutterBottom sx={{ borderBottom: '2px solid #eee' }}>Reviews</Typography>
      
      {/* Add Review Form */}
      <Box component="form" onSubmit={handleSubmitReview} sx={{ mb: 4, p: 3, bgcolor: '#f9f9f9', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>Leave a Review</Typography>
        <Box sx={{ mb: 2 }}>
            <Typography component="legend">Rating</Typography>
            <Rating name="simple-controlled" value={newRating} onChange={(event, newValue) => setNewRating(newValue)} />
        </Box>
        {!isAuthenticated && (
            <TextField label="Your Name" fullWidth size="small" sx={{ mb: 2 }} value={guestName} onChange={e => setGuestName(e.target.value)} />
        )}
        <TextField label="Comment" multiline rows={2} fullWidth sx={{ mb: 2 }} value={comment} onChange={e => setComment(e.target.value)} />
        <Button type="submit" variant="contained">Submit Review</Button>
      </Box>

      {/* Display Reviews */}
      <Grid container spacing={2}>
        {reviews.map(review => (
            <Grid item xs={12} md={6} key={review.id}>
                <Card variant="outlined">
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Avatar sx={{ bgcolor: 'orange', mr: 2 }}>{review.user_name.charAt(0)}</Avatar>
                            <Box>
                                <Typography variant="subtitle1" fontWeight="bold">{review.user_name}</Typography>
                                <Rating value={review.rating} size="small" readOnly />
                            </Box>
                        </Box>
                        <Typography variant="body2">{review.comment}</Typography>
                        <Typography variant="caption" color="text.secondary">
                            {new Date(review.created_at).toLocaleDateString()}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default RestaurantPage;