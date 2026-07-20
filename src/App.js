import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Rooms from './pages/Rooms';
import Booking from './pages/Booking';
import Admin from './pages/Admin';
import { isAuthenticated, getRole } from './services/authService';

// Protected Route — μόνο για logged in χρήστες
function PrivateRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" />;
}

// Admin Route — μόνο για ADMIN
function AdminRoute({ children }) {
  return isAuthenticated() && getRole() === 'ADMIN'
    ? children
    : <Navigate to="/rooms" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/rooms" element={
          <PrivateRoute><Rooms /></PrivateRoute>
        } />
        <Route path="/booking/:roomId" element={
          <PrivateRoute><Booking /></PrivateRoute>
        } />
        <Route path="/admin" element={
          <AdminRoute><Admin /></AdminRoute>
        } />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;