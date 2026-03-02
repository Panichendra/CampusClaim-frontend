import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  // Check if the token exists in localStorage
  const token = localStorage.getItem('token');

  // If no token, redirect them to the login page
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If token exists, let them pass through to the page
  return children;
};

export default ProtectedRoute;