import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Home,
  UtensilsCrossed,
  Calculator,
  LayoutDashboard,
  BookOpen,
  Calendar,
  User,
  LogOut,
  LogIn,
  UserPlus,
  Menu,
  X,
  Shield,
  Database
} from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <UtensilsCrossed size={24} />
          <span>FoodCal</span>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul className={`navbar-menu ${isMenuOpen ? 'mobile-open' : ''}`}>
          {/* Public navigation */}
          <li>
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              <Home size={18} />
              <span>Trang chủ</span>
            </Link>
          </li>
          <li>
            <Link to="/foods" onClick={() => setIsMenuOpen(false)}>
              <UtensilsCrossed size={18} />
              <span>Thực phẩm</span>
            </Link>
          </li>
          <li>
            <Link to="/bmi-calculator" onClick={() => setIsMenuOpen(false)}>
              <Calculator size={18} />
              <span>Tính BMI</span>
            </Link>
          </li>

          {user ? (
            <>
              {/* Admin navigation */}
              {isAdmin ? (
                <>
                  <li>
                    <Link to="/admin/dashboard" onClick={() => setIsMenuOpen(false)}>
                      <Shield size={18} />
                      <span>Admin Dashboard</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/admin/foods" onClick={() => setIsMenuOpen(false)}>
                      <UtensilsCrossed size={18} />
                      <span>Quản lý thực phẩm</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/admin/menus" onClick={() => setIsMenuOpen(false)}>
                      <Database size={18} />
                      <span>Quản lý thực đơn</span>
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  {/* Member navigation */}
                  <li>
                    <Link to="/member/dashboard" onClick={() => setIsMenuOpen(false)}>
                      <LayoutDashboard size={18} />
                      <span>Dashboard</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/member/menu" onClick={() => setIsMenuOpen(false)}>
                      <BookOpen size={18} />
                      <span>Thực đơn</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/member/daily-log" onClick={() => setIsMenuOpen(false)}>
                      <Calendar size={18} />
                      <span>Nhật ký</span>
                    </Link>
                  </li>
                </>
              )}

              {/* User info and logout */}
              <li className="user-info">
                {isAdmin ? (
                  <span className="admin-label">
                    <Shield size={16} />
                    <span>Admin</span>
                  </span>
                ) : (
                  <Link to="/member/profile" onClick={() => setIsMenuOpen(false)}>
                    <User size={18} />
                    <span>{user.fullName || user.username}</span>
                  </Link>
                )}
              </li>
              <li>
                <button onClick={handleLogout} className="btn-logout">
                  <LogOut size={18} />
                  <span>Đăng xuất</span>
                </button>
              </li>
            </>
          ) : (
            <>
              {/* Guest navigation */}
              <li>
                <Link to="/login" className="btn-login" onClick={() => setIsMenuOpen(false)}>
                  <LogIn size={18} />
                  <span>Đăng nhập</span>
                </Link>
              </li>
              <li>
                <Link to="/register" className="btn-register" onClick={() => setIsMenuOpen(false)}>
                  <UserPlus size={18} />
                  <span>Đăng ký</span>
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
