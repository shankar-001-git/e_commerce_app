import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { List, ListItem, Typography, Button } from '@mui/material';

const Cart = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:8000/api/cart/', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setItems(res.data);
    };
    fetchCart();
  }, []);

  const updateQuantity = async (itemId, qty) => {
    const token = localStorage.getItem('token');
    await axios.put('http://localhost:8000/api/cart/', { item_id: itemId, quantity: qty }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    // Refresh cart
    window.location.reload();
  };

  const removeItem = async (itemId) => {
    const token = localStorage.getItem('token');
    await axios.delete('http://localhost:8000/api/cart/', { data: { item_id: itemId }, headers: { Authorization: `Bearer ${token}` } });
    window.location.reload();
  };

  return (
    <List>
      {items.map((item) => (
        <ListItem key={item.id}>
          <Typography>{item.product.name} x {item.quantity}</Typography>
          <Button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
          <Button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
          <Button onClick={() => removeItem(item.id)}>Remove</Button>
        </ListItem>
      ))}
      <Button href="/checkout">Checkout</Button>
    </List>
  );
};

export default Cart;