import React, { useState } from "react";
import API from "../utils/axiosConfig";
import { TextField, Button, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("login/", { username, password });
      localStorage.setItem("token", res.data.access);
      localStorage.setItem("isAdmin", res.data.is_admin || false);
      navigate("/");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h5">Login</Typography>
      <form onSubmit={handleSubmit}>
        <TextField fullWidth label="Username" value={username} onChange={(e) => setUsername(e.target.value)} margin="normal"/>
        <TextField fullWidth label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} margin="normal"/>
        <Button type="submit" variant="contained" fullWidth>Login</Button>
      </form>
    </Container>
  );
};

export default Login;
