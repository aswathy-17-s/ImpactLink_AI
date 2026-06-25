import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'; // Remove BrowserRouter/Router import
import LandingPage from './pages/LandingPage';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(localStorage.getItem('token')));
  const [userRole, setUserRole] = useState(localStorage.getItem('role'));

  const login = (role) => {
    setIsAuthenticated(true);
    setUserRole(role);
    if (role === 'Admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsAuthenticated(false);
    setUserRole(null);
    navigate('/');
  };

  return (
    // <Router> was removed from here because it is now in main.jsx
    <Routes>
      <Route
        path="/"
        element={
          !isAuthenticated ? (
            <LandingPage onLogin={login} />
          ) : userRole === 'Admin' ? (
            <Navigate to="/admin" />
          ) : (
            <Navigate to="/dashboard" />
          )
        }
      />
      <Route
        path="/dashboard"
        element={isAuthenticated ? <StudentDashboard onLogout={logout} /> : <Navigate to="/" />}
      />
      <Route
        path="/admin"
        element={
          isAuthenticated ? (
            userRole === 'Admin' ? (
              <AdminDashboard onLogout={logout} />
            ) : (
              <Navigate to="/dashboard" />
            )
          ) : (
            <Navigate to="/" />
          )
        }
      />
    </Routes>
  );
}

export default App;