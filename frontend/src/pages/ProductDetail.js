import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Typography, Button } from '@mui/material';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:8000/api/products/${id}/`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProduct(res.data);
    };
    fetchProduct();
  }, [id]);

  const addToCart = async () => {
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:8000/api/cart/', { product_id: id }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert('Added to cart');
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div>
      <Typography variant="h4">{product.name}</Typography>
      <Typography>{product.description}</Typography>
      <Typography>${product.price}</Typography>
      <Button onClick={addToCart}>Add to Cart</Button>
    </div>
  );
};

export default ProductDetail;