import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, admin = false }) => {
  const token = localStorage.getItem("token");
  const userIsAdmin = localStorage.getItem("isAdmin") === "true"; // Backend should set this

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (admin && !userIsAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
