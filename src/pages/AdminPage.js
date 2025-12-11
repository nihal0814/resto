// src/pages/AdminPage.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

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
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import InputLabel from '@mui/material/InputLabel';
import Alert from '@mui/material/Alert';

function AdminPage() {
  const [tabIndex, setTabIndex] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
        👨‍🍳 Admin Dashboard
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabIndex} onChange={handleTabChange} indicatorColor="primary" textColor="primary">
          <Tab label="Kitchen Orders" />
          <Tab label="Menu Management" />
        </Tabs>
      </Box>

      {/* Show component based on Tab Index */}
      {tabIndex === 0 && <OrdersManager />}
      {tabIndex === 1 && <MenuManager />}
    </Container>
  );
}

// --- SUB-COMPONENT: ORDER MANAGER ---
function OrdersManager() {
  const [orders, setOrders] = useState([]);
  
  useEffect(() => {
    axios.get('http://localhost:5000/api/orders/admin/all')
      .then(res => setOrders(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, { status: newStatus });
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'warning';
      case 'Cooking': return 'info';
      case 'Out for Delivery': return 'primary';
      case 'Delivered': return 'success';
      case 'Cancelled': return 'error';
      default: return 'default';
    }
  };

  return (
    <TableContainer component={Paper} elevation={3}>
      <Table>
        <TableHead sx={{ bgcolor: '#f5f5f5' }}>
          <TableRow>
            <TableCell><strong>ID</strong></TableCell>
            <TableCell><strong>Details</strong></TableCell>
            <TableCell><strong>Total</strong></TableCell>
            <TableCell><strong>Date</strong></TableCell>
            <TableCell><strong>Status</strong></TableCell>
            <TableCell><strong>Action</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} hover>
              <TableCell>#{order.id}</TableCell>
              <TableCell>
                <Typography variant="body2" fontWeight="bold">{order.guest_name}</Typography>
                <Typography variant="caption" color="textSecondary">{order.restaurant_name}</Typography>
              </TableCell>
              <TableCell>${order.total_price}</TableCell>
              <TableCell>{new Date(order.created_at).toLocaleDateString()}</TableCell>
              <TableCell>
                <Chip label={order.status} color={getStatusColor(order.status)} size="small" variant="outlined" />
              </TableCell>
              <TableCell>
                <FormControl size="small">
                  <Select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    sx={{ height: 32, fontSize: '0.875rem' }}
                  >
                    <MenuItem value="Pending">Pending</MenuItem>
                    <MenuItem value="Cooking">Cooking</MenuItem>
                    <MenuItem value="Out for Delivery">Out for Delivery</MenuItem>
                    <MenuItem value="Delivered">Delivered</MenuItem>
                    <MenuItem value="Cancelled">Cancelled</MenuItem>
                  </Select>
                </FormControl>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

// --- SUB-COMPONENT: MENU MANAGER ---
function MenuManager() {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState('');
  const [menuItems, setMenuItems] = useState([]);
  const [msg, setMsg] = useState('');
  
  // Form State
  const [newItem, setNewItem] = useState({ name: '', price: '', description: '', image_url: '' });

  useEffect(() => {
    axios.get('http://localhost:5000/api/restaurants').then(res => setRestaurants(res.data));
  }, []);

  useEffect(() => {
    if (selectedRestaurant) {
      axios.get(`http://localhost:5000/api/restaurants/${selectedRestaurant}`)
        .then(res => setMenuItems(res.data.menu));
    }
  }, [selectedRestaurant]);

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!selectedRestaurant) return alert("Select a restaurant first");
    
    try {
      await axios.post('http://localhost:5000/api/menu', { ...newItem, restaurant_id: selectedRestaurant });
      setMsg('Item Added Successfully!');
      const res = await axios.get(`http://localhost:5000/api/restaurants/${selectedRestaurant}`);
      setMenuItems(res.data.menu);
      setNewItem({ name: '', price: '', description: '', image_url: '' });
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      alert('Error adding item');
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/menu/${id}`);
      setMenuItems(prev => prev.filter(item => item.id !== id));
    } catch (err) { alert("Error deleting item"); }
  };

  return (
    <Paper sx={{ p: 4 }} elevation={3}>
      <FormControl fullWidth sx={{ mb: 4 }}>
        <InputLabel>Select Restaurant to Manage</InputLabel>
        <Select
          value={selectedRestaurant}
          label="Select Restaurant to Manage"
          onChange={(e) => setSelectedRestaurant(e.target.value)}
        >
          {restaurants.map(r => <MenuItem key={r.id} value={r.id}>{r.name}</MenuItem>)}
        </Select>
      </FormControl>

      {selectedRestaurant && (
        <Grid container spacing={4}>
          {/* Add Form */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>Add New Item</Typography>
            {msg && <Alert severity="success" sx={{ mb: 2 }}>{msg}</Alert>}
            
            <Box component="form" onSubmit={handleAddItem} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField label="Item Name" required size="small" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} />
              <TextField label="Price" type="number" required size="small" value={newItem.price} onChange={e => setNewItem({...newItem, price: e.target.value})} />
              <TextField label="Description" multiline rows={2} size="small" value={newItem.description} onChange={e => setNewItem({...newItem, description: e.target.value})} />
              <TextField label="Image URL (Optional)" size="small" value={newItem.image_url} onChange={e => setNewItem({...newItem, image_url: e.target.value})} />
              <Button type="submit" variant="contained">Add to Menu</Button>
            </Box>
          </Grid>

          {/* Menu List */}
          <Grid item xs={12} md={8}>
            <Typography variant="h6" gutterBottom>Current Menu</Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead sx={{ bgcolor: '#eee' }}>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Price</TableCell>
                    <TableCell align="right">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {menuItems.map(item => (
                    <TableRow key={item.id}>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>${item.price}</TableCell>
                      <TableCell align="right">
                        <IconButton color="error" onClick={() => handleDelete(item.id)}>
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      )}
    </Paper>
  );
}

export default AdminPage;