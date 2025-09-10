import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Typography, Button } from '@mui/material';

const OrderConfirmation = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:8000/api/orders/`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const found = res.data.find(o => o.id === parseInt(id));
      setOrder(found);
    };
    fetchOrder();
  }, [id]);

  const downloadPDF = () => {
    const token = localStorage.getItem('token');
    axios.get(`http://localhost:8000/api/order/receipt/${id}/`, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: 'blob'
    }).then((response) => {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'receipt.pdf');
      document.body.appendChild(link);
      link.click();
    });
  };

  if (!order) return <div>Loading...</div>;

  return (
    <div>
      <Typography>Order Confirmed! ID: {order.id}</Typography>
      <Typography>Total: ${order.total_price}</Typography>
      <Button onClick={downloadPDF}>Download Receipt PDF</Button>
    </div>
  );
};

export default OrderConfirmation;