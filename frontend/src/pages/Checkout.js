import React from 'react';
import axios from 'axios';
import { Typography } from "@mui/material";
import { Button } from '@mui/material';

const Checkout = () => {
  const handleCheckout = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.post('http://localhost:8000/api/order/', {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    window.location.href = `/order/${res.data.id}`;
  };

  return (
    <div>
      <Typography>Checkout Page (Mock Payment)</Typography>
      <Button onClick={handleCheckout}>Pay Now</Button>
    </div>
  );
};

export default Checkout;