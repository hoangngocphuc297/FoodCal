import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminAPI, guestAPI } from '../../api/api';
import {
  Users,
  Utensils,
  MenuSquare,
  TrendingUp,
  Shield,
  Database,
  ChefHat,
  BarChart3,
  Plus
} from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalFoods: 0,
    totalMenuTypes: 0,
    totalUsers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      console.log('Fetching admin stats...');
      // Use admin stats API
      const statsResponse = await adminAPI.getStats();
      console.log('Stats response:', statsResponse);

      if (statsResponse.data.success) {
        setStats({
          totalFoods: statsResponse.data.data.totalFoods || 0,
          totalMenuTypes: statsResponse.data.data.totalMenuTypes || 0,
          totalUsers: statsResponse.data.data.totalUsers || 0
        });
      }
    } catch (err) {
      console.error('Error fetching stats:', err);
      // Fallback to individual API calls if stats API fails
      try {
        const [foodsResponse, menuTypesResponse] = await Promise.all([
          guestAPI.getAllFoods(),
          adminAPI.getAllMenuTypes()
        ]);

        setStats({
          totalFoods: foodsResponse.data.data?.length || 0,
          totalMenuTypes: menuTypesResponse.data.data?.length || 0,
          totalUsers: 0 // Unknown if stats API fails
        });
      } catch (fallbackErr) {
        console.error('Fallback fetch error:', fallbackErr);
      }
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    {
      title: 'Thêm món ăn mới',
      description: 'Thêm thực phẩm vào kho dữ liệu',
      icon: <Plus size={24} />,
      link: '/admin/foods',
      color: 'bg-blue'
    },
    {
      title: 'Quản lý thực đơn',
      description: 'Tạo và chỉnh sửa thực đơn mẫu',
      icon: <MenuSquare size={24} />,
      link: '/admin/menus',
      color: 'bg-green'
    },
    {
      title: 'Xem báo cáo',
      description: 'Thống kê sử dụng hệ thống',
      icon: <BarChart3 size={24} />,
      link: '/admin/reports',
      color: 'bg-purple'
    }
  ];

  if (loading) {
    return (
      <div className="admin-dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>
            <Shield className="admin-shield" />
            Bảng điều khiển Admin
          </h1>
          <p>Chào mừng trở lại, <strong>{user?.fullName || user?.username}</strong></p>
        </div>
        <div className="admin-badge">
          <span>Quản trị viên</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon bg-orange">
            <Utensils size={32} />
          </div>
          <div className="stat-content">
            <h3>{stats.totalFoods}</h3>
            <p>Tổng thực phẩm</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-green">
            <MenuSquare size={32} />
          </div>
          <div className="stat-content">
            <h3>{stats.totalMenuTypes}</h3>
            <p>Loại thực đơn</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-blue">
            <Users size={32} />
          </div>
          <div className="stat-content">
            <h3>{stats.totalUsers}</h3>
            <p>Người dùng</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-purple">
            <TrendingUp size={32} />
          </div>
          <div className="stat-content">
            <h3>95%</h3>
            <p>Hiệu suất</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="quick-actions-section">
          <h2>
            <ChefHat className="section-icon" />
            Thao tác nhanh
          </h2>
          <div className="quick-actions-grid">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.link} className="quick-action-card">
                <div className={`action-icon ${action.color}`}>
                  {action.icon}
                </div>
                <div className="action-content">
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="management-section">
          <h2>
            <Database className="section-icon" />
            Quản lý hệ thống
          </h2>
          <div className="management-grid">
            <Link to="/admin/foods" className="management-card">
              <div className="card-header">
                <Utensils className="card-icon" />
                <h3>Quản lý thực phẩm</h3>
              </div>
              <p>Thêm, sửa, xóa các món ăn trong kho dữ liệu. Cập nhật thông tin dinh dưỡng và đơn vị tính.</p>
              <div className="card-footer">
                <span className="item-count">{stats.totalFoods} món ăn</span>
              </div>
            </Link>

            <Link to="/admin/menus" className="management-card">
              <div className="card-header">
                <MenuSquare className="card-icon" />
                <h3>Thực đơn mẫu</h3>
              </div>
              <p>Tạo và quản lý các thực đơn cho từng nhóm BMI. Gán món ăn cho các bữa trong ngày.</p>
              <div className="card-footer">
                <span className="item-count">{stats.totalMenuTypes} thực đơn</span>
              </div>
            </Link>

            <div className="management-card coming-soon">
              <div className="card-header">
                <BarChart3 className="card-icon" />
                <h3>Thống kê & Báo cáo</h3>
              </div>
              <p>Xem báo cáo sử dụng, thống kê người dùng và hiệu quả của các thực đơn.</p>
              <div className="card-footer">
                <span className="coming-soon-badge">Sắp có</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;