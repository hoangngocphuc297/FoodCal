import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

// Guest pages
import Home from './pages/guest/Home';
import Login from './pages/guest/Login';
import Register from './pages/guest/Register';
import FoodList from './pages/guest/FoodList';
import BmiCalculator from './pages/guest/BmiCalculator';

// Member pages
import Dashboard from './pages/member/Dashboard';
import DailyLog from './pages/member/DailyLog';
import Menu from './pages/member/Menu';
import Profile from './pages/member/Profile';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminFoods from './pages/admin/AdminFoods';
import AdminMenus from './pages/admin/AdminMenus';

// Protected route wrapper
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, isAdmin } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/member/dashboard" />;
  }

  return children;
};

const AppContent = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Guest routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/foods" element={<FoodList />} />
        <Route path="/bmi-calculator" element={<BmiCalculator />} />

        {/* Admin routes */}
        <Route path="/admin/dashboard" element={<ProtectedRoute requireAdmin><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/foods" element={<ProtectedRoute requireAdmin><AdminFoods /></ProtectedRoute>} />
        <Route path="/admin/menus" element={<ProtectedRoute requireAdmin><AdminMenus /></ProtectedRoute>} />

        {/* Member routes */}
        <Route path="/member/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/member/daily-log" element={<ProtectedRoute><DailyLog /></ProtectedRoute>} />
        <Route path="/member/menu" element={<ProtectedRoute><Menu /></ProtectedRoute>} />
        <Route path="/member/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
