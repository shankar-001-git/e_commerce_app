import React, { useState, useEffect } from 'react';
import API from '../api';
import {
  TextField,
  Button,
  List,
  ListItem,
  Typography,
  Select,
  MenuItem,
  Box,
} from '@mui/material';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [statusUpdates, setStatusUpdates] = useState({});

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await API.get('products/');
      setProducts(res.data);
    };
    fetchProducts();
  }, []);

  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      const res = await API.get('orders/');
      setOrders(res.data);
    };
    fetchOrders();
  }, []);

  // Add product
  const addProduct = async () => {
    await API.post('products/', {
      name,
      description,
      price: parseFloat(price),
      category: parseInt(category),
    });
    window.location.reload();
  };

  // Delete product
  const deleteProduct = async (id) => {
    await API.delete(`products/${id}/`);
    window.location.reload();
  };

  // Update order status
  const updateOrderStatus = async (orderId, newStatus) => {
    await API.put(`orders/${orderId}/`, { status: newStatus });
    alert('Order status updated!');
    window.location.reload();
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Typography variant="h5" gutterBottom>
        Admin Dashboard
      </Typography>

      {/* Product Management */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h6">Manage Products</Typography>
        <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <TextField
            label="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <TextField
            label="Category ID"
            type="number"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <Button variant="contained" onClick={addProduct}>
            Add
          </Button>
        </Box>

        <List>
          {products.map((p) => (
            <ListItem key={p.id} sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography>
                {p.name} – ${p.price}
              </Typography>
              <Box>
                <Button size="small" variant="outlined" sx={{ mr: 1 }}>
                  Edit
                </Button>
                <Button
                  size="small"
                  color="error"
                  variant="outlined"
                  onClick={() => deleteProduct(p.id)}
                >
                  Delete
                </Button>
              </Box>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Order Management */}
      <Box>
        <Typography variant="h6">Manage Orders</Typography>
        <List>
          {orders.map((order) => (
            <ListItem
              key={order.id}
              sx={{ display: 'flex', justifyContent: 'space-between' }}
            >
              <Typography sx={{ flexGrow: 1 }}>
                Order #{order.id} – Total: ${order.total_price} – Status:{' '}
                {order.status}
              </Typography>
              <Select
                size="small"
                value={statusUpdates[order.id] || order.status}
                onChange={(e) =>
                  setStatusUpdates({
                    ...statusUpdates,
                    [order.id]: e.target.value,
                  })
                }
                sx={{ mr: 2, minWidth: 120 }}
              >
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Processing">Processing</MenuItem>
                <MenuItem value="Shipped">Shipped</MenuItem>
                <MenuItem value="Delivered">Delivered</MenuItem>
              </Select>
              <Button
                variant="contained"
                size="small"
                onClick={() =>
                  updateOrderStatus(order.id, statusUpdates[order.id] || order.status)
                }
              >
                Update
              </Button>
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
