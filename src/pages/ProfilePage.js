// src/pages/ProfilePage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

// MUI Imports
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';

function ProfilePage() {
  const { user } = useAuth(); // Get current user data
  
  // Local state for the form
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');

  // Load user data into form when page opens
  useEffect(() => {
    if (user) {
      setAddress(user.address || '');
      setPhone(user.phone || '');
    }
  }, [user]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      // Use the token automatically handled by AuthContext headers
      await axios.put('http://localhost:5000/api/auth/profile', {
        address,
        phone
      });
      setMsg('Profile Updated Successfully!');
      
      // Force a reload so the Context updates (simple way)
      // In a pro app, you'd update the Context state directly
      setTimeout(() => window.location.reload(), 1000);
      
    } catch (err) {
      setMsg('Error updating profile');
    }
  };

  if (!user) return <p>Loading...</p>;

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          My Profile
        </Typography>

        {msg && <Alert severity="success" sx={{ mb: 2 }}>{msg}</Alert>}

        <Box component="form" onSubmit={handleUpdate}>
          {/* Read Only Fields */}
          <TextField label="Name" fullWidth margin="normal" value={user.name} disabled />
          <TextField label="Email" fullWidth margin="normal" value={user.email} disabled />
          
          {/* Editable Fields */}
          <TextField 
            label="Phone Number" 
            fullWidth 
            margin="normal" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 234 567 8900"
          />
          
          <TextField 
            label="Default Delivery Address" 
            fullWidth 
            margin="normal" 
            multiline 
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="123 Main St, Apt 4B..."
          />

          <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 3 }}>
            Save Changes
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default ProfilePage;