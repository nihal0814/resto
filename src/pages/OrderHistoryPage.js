// src/pages/OrderHistoryPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

// MUI Imports
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';

function OrderHistoryPage() {
  const { isAuthenticated } = useAuth();
  const [email, setEmail] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) fetchMyOrders();
  }, [isAuthenticated]);

  const fetchMyOrders = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/api/orders/my-orders');
      setOrders(res.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  const handleGuestSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/orders/${email}`);
      setOrders(res.data);
    } catch (err) { alert('No orders found'); } finally { setLoading(false); }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return 'success';
      case 'Cancelled': return 'error';
      default: return 'warning';
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        📦 Order History
      </Typography>

      {!isAuthenticated && (
        <Box component="form" onSubmit={handleGuestSearch} sx={{ display: 'flex', gap: 2, mb: 4, p: 3, bgcolor: '#f5f5f5', borderRadius: 2 }}>
          <TextField 
            label="Enter Guest Email" 
            variant="outlined" 
            fullWidth 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit" variant="contained" size="large">Find</Button>
        </Box>
      )}

      {loading && <Typography>Loading...</Typography>}

      {orders.map((order) => (
        <Card key={order.id} sx={{ mb: 2, borderLeft: '6px solid #1976d2' }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="h6">
                Order #{order.id}
              </Typography>
              <Chip label={order.status} color={getStatusColor(order.status)} />
            </Box>
            
            <Divider sx={{ my: 1 }} />
            
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">Restaurant</Typography>
                <Typography variant="body1">{order.restaurant_name}</Typography>
              </Grid>
              <Grid item xs={6} sx={{ textAlign: 'right' }}>
                <Typography variant="body2" color="text.secondary">Total Amount</Typography>
                <Typography variant="h6">${order.total_price}</Typography>
              </Grid>
            </Grid>
            
            <Typography variant="caption" display="block" sx={{ mt: 1, color: '#999' }}>
              Placed on: {new Date(order.created_at).toLocaleDateString()}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}

export default OrderHistoryPage;