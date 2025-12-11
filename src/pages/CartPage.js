// src/pages/CartPage.js
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// MUI Imports
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Alert from '@mui/material/Alert';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import CircularProgress from '@mui/material/CircularProgress';

function CartPage() {
  const { cartItems, cartTotal, removeFromCart, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Form State
  const [guestData, setGuestData] = useState({ name: '', email: '' });
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [isProcessing, setIsProcessing] = useState(false); 
  // For loading spinner

  


  const onCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return alert('Cart is empty');
    if (!address) return alert('Please enter delivery address');

    setIsProcessing(true); // Start loading spinner

    // Simulate a 2-second delay for "Payment Processing"
    setTimeout(async () => {
      await processOrder();
    }, 2000);
  };

  const processOrder = async () => {
    const restaurant_id = cartItems[0].restaurant_id;
    const orderItems = cartItems.map(item => ({
      menu_item_id: item.id,
      quantity: item.quantity,
      price: item.price,
    }));

    const orderPayload = {
      restaurant_id,
      total_price: cartTotal.toFixed(2),
      items: orderItems,
      address,          // Send Address
      payment_method: paymentMethod // Send Payment Method
    };

    if (isAuthenticated && user) {
      orderPayload.user_id = user.id;
      orderPayload.user_name = user.name;
      orderPayload.user_email = user.email;
    } else {
      if (!guestData.name || !guestData.email) {
        setIsProcessing(false);
        return alert('Please fill in details');
      }
      orderPayload.guest_name = guestData.name;
      orderPayload.guest_email = guestData.email;
    }

    try {
      await axios.post('http://localhost:5000/api/orders', orderPayload);
      alert('Order placed successfully!');
      clearCart();
      setIsProcessing(false);
      if(isAuthenticated) navigate('/my-orders'); 
      else navigate('/'); 
    } catch (err) {
      console.error(err);
      alert('Error placing order.');
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <Container sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>Your Cart is Empty</Typography>
        <Button variant="contained" onClick={() => navigate('/')}>Browse Restaurants</Button>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, mb: 8 }}>
      <Typography variant="h4" gutterBottom>Shopping Cart</Typography>

      {/* Cart Items Table */}
      <TableContainer component={Paper} sx={{ mb: 4 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell>Item</TableCell>
              <TableCell align="center">Quantity</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cartItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell><Typography variant="subtitle1" fontWeight="bold">{item.name}</Typography></TableCell>
                <TableCell align="center">{item.quantity}</TableCell>
                <TableCell align="right">${item.price}</TableCell>
                <TableCell align="right">${(item.price * item.quantity).toFixed(2)}</TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => removeFromCart(item.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell colSpan={3} sx={{ borderBottom: 'none' }}></TableCell>
              <TableCell align="right" sx={{ borderBottom: 'none' }}>
                <Typography variant="h5" fontWeight="bold">Total: ${cartTotal.toFixed(2)}</Typography>
              </TableCell>
              <TableCell sx={{ borderBottom: 'none' }}></TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      {/* Checkout Section */}
      <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
        <Typography variant="h5" gutterBottom sx={{ borderBottom: '1px solid #ddd', pb: 1 }}>
          Checkout Details
        </Typography>
        
        <Box component="form" onSubmit={onCheckout}>
          
          {/* Guest Fields (Only if not logged in) */}
          {!isAuthenticated && (
            <Box sx={{ mb: 2 }}>
              <TextField label="Full Name" fullWidth margin="normal" required size="small"
                value={guestData.name} onChange={(e) => setGuestData({ ...guestData, name: e.target.value })} />
              <TextField label="Email Address" fullWidth margin="normal" required type="email" size="small"
                value={guestData.email} onChange={(e) => setGuestData({ ...guestData, email: e.target.value })} />
            </Box>
          )}

          {/* Logged in User Badge */}
          {isAuthenticated && (
            <Alert severity="success" sx={{ mb: 2 }}>Logged in as <strong>{user?.name}</strong></Alert>
          )}

          {/* Address Field */}
          <TextField
            label="Delivery Address"
            multiline rows={2}
            fullWidth
            required
            margin="normal"
            placeholder="Street, City, Zip Code"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          {/* Payment Method Radio Buttons */}
          <FormControl component="fieldset" sx={{ mt: 2, mb: 2 }}>
            <FormLabel component="legend">Payment Method</FormLabel>
            <RadioGroup row value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
              <FormControlLabel value="Cash" control={<Radio />} label="Cash on Delivery" />
              <FormControlLabel value="Card" control={<Radio />} label="Credit Card (Simulated)" />
            </RadioGroup>
          </FormControl>

          {/* Submit Button with Loading Spinner */}
          <Button 
            type="submit" 
            variant="contained" 
            size="large" 
            fullWidth 
            disabled={isProcessing}
            sx={{ height: 50 }}
          >
            {isProcessing ? <CircularProgress size={24} color="inherit" /> : `Pay $${cartTotal.toFixed(2)}`}
          </Button>

        </Box>
      </Paper>
    </Container>
  );
}

export default CartPage;