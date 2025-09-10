import React, { useState, useEffect } from "react";
import API from "../utils/axiosConfig";
import { Grid, Card, CardContent, Typography, Button } from "@mui/material";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("products/").then((res) => setProducts(res.data));
  }, []);

  return (
    <Grid container spacing={2} sx={{ p: 2 }}>
      {products.map((p) => (
        <Grid item xs={12} sm={6} md={4} key={p.id}>
          <Card>
            <CardContent>
              <Typography variant="h6">{p.name}</Typography>
              <Typography>${p.price}</Typography>
              <Button href={`/product/${p.id}`}>Details</Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductList;
