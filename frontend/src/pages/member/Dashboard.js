import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { memberAPI } from '../../api/api';
import {
  Activity,
  Target,
  BookOpen,
  Calendar,
  User,
  TrendingUp,
  Zap,
  Scale,
  Heart,
  PlusCircle
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [dailySummary, setDailySummary] = useState(null);
  const [recommendedMenu, setRecommendedMenu] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const today = new Date().toISOString().split('T')[0];

      const [profileRes, summaryRes, menuRes] = await Promise.all([
        memberAPI.getProfile(user.userId),
        memberAPI.getDailySummary(user.userId, today),
        memberAPI.getRecommendedMenu(user.userId),
      ]);

      if (profileRes.data.success) setProfile(profileRes.data.data);
      if (summaryRes.data.success) setDailySummary(summaryRes.data.data);
      if (menuRes.data.success) setRecommendedMenu(menuRes.data.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  }, [user.userId]);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Đang tải dữ liệu...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="dashboard-error">
        <h2>Không thể tải thông tin</h2>
        <button onClick={fetchData}>Thử lại</button>
      </div>
    );
  }

  const caloriesPercent = dailySummary
    ? Math.min((dailySummary.totalCalories / dailySummary.targetCalories) * 100, 100)
    : 0;

  const getBMIStatus = (bmi) => {
    if (bmi < 18.5) return { text: 'Thiếu cân', color: '#3b82f6' };
    if (bmi < 25) return { text: 'Bình thường', color: '#10b981' };
    if (bmi < 30) return { text: 'Thừa cân', color: '#f59e0b' };
    return { text: 'Béo phì', color: '#ef4444' };
  };

  const bmiStatus = getBMIStatus(profile.bmi);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Chào mừng trở lại, {user.fullName}! 👋</h1>
          <p>Hôm nay là một ngày tuyệt vời để theo dõi sức khỏe của bạn</p>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <TrendingUp className="stat-icon" />
            <div>
              <span className="stat-number">{profile.bmi.toFixed(1)}</span>
              <span className="stat-label">BMI</span>
            </div>
          </div>
          <div className="stat-item">
            <Target className="stat-icon" />
            <div>
              <span className="stat-number">{profile.targetCalories.toFixed(0)}</span>
              <span className="stat-label">Cal/ngày</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="main-cards">
          {/* BMI Card */}
          <div className="card bmi-card">
            <div className="card-header">
              <div className="card-title">
                <Scale className="card-icon" />
                <h3>Chỉ số BMI</h3>
              </div>
              <div className="bmi-badge" style={{ backgroundColor: bmiStatus.color }}>
                {bmiStatus.text}
              </div>
            </div>
            <div className="bmi-display">
              <div className="bmi-circle">
                <span className="bmi-value">{profile.bmi.toFixed(1)}</span>
              </div>
              <div className="bmi-details">
                <div className="detail-item">
                  <span className="label">Chiều cao</span>
                  <span className="value">{profile.height} cm</span>
                </div>
                <div className="detail-item">
                  <span className="label">Cân nặng</span>
                  <span className="value">{profile.weight} kg</span>
                </div>
              </div>
            </div>
          </div>

          {/* Calories Card */}
          <div className="card calories-card">
            <div className="card-header">
              <div className="card-title">
                <Zap className="card-icon" />
                <h3>Calories hôm nay</h3>
              </div>
              <div className="calories-percentage">
                {caloriesPercent.toFixed(0)}%
              </div>
            </div>
            <div className="calories-content">
              <div className="calories-progress">
                <svg className="progress-ring" width="120" height="120">
                  <circle
                    className="progress-ring-background"
                    stroke="#f1f5f9"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                  />
                  <circle
                    className="progress-ring-fill"
                    stroke="#2563eb"
                    strokeWidth="8"
                    fill="transparent"
                    r="52"
                    cx="60"
                    cy="60"
                    strokeDasharray={`${2 * Math.PI * 52}`}
                    strokeDashoffset={`${2 * Math.PI * 52 * (1 - caloriesPercent / 100)}`}
                  />
                </svg>
                <div className="calories-center">
                  <span className="consumed">{dailySummary?.totalCalories.toFixed(0) || 0}</span>
                  <span className="target">/{profile.targetCalories.toFixed(0)}</span>
                </div>
              </div>
              <div className="calories-summary">
                <div className="summary-item">
                  <span className="label">Tiêu thụ</span>
                  <span className="value">{dailySummary?.totalCalories.toFixed(0) || 0} cal</span>
                </div>
                <div className="summary-item">
                  <span className="label">Còn lại</span>
                  <span className="value">{Math.max(0, profile.targetCalories - (dailySummary?.totalCalories || 0)).toFixed(0)} cal</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="secondary-cards">
          {/* Macró Card */}
          <div className="card macros-card">
            <div className="card-header">
              <div className="card-title">
                <Activity className="card-icon" />
                <h3>Dinh dưỡng hôm nay</h3>
              </div>
            </div>
            <div className="macros-grid">
              <div className="macro-item protein">
                <div className="macro-icon">P</div>
                <div className="macro-info">
                  <span className="macro-label">Protein</span>
                  <span className="macro-value">{dailySummary?.totalProtein.toFixed(1) || 0}g</span>
                </div>
              </div>
              <div className="macro-item fat">
                <div className="macro-icon">F</div>
                <div className="macro-info">
                  <span className="macro-label">Chất béo</span>
                  <span className="macro-value">{dailySummary?.totalFat.toFixed(1) || 0}g</span>
                </div>
              </div>
              <div className="macro-item carbs">
                <div className="macro-icon">C</div>
                <div className="macro-info">
                  <span className="macro-label">Carbs</span>
                  <span className="macro-value">{dailySummary?.totalCarbs.toFixed(1) || 0}g</span>
                </div>
              </div>
            </div>
          </div>

          {/* Menu Card */}
          <div className="card menu-card">
            <div className="card-header">
              <div className="card-title">
                <BookOpen className="card-icon" />
                <h3>Thực đơn đề xuất</h3>
              </div>
            </div>
            <div className="menu-content">
              {recommendedMenu ? (
                <>
                  <h4 className="menu-name">{recommendedMenu.menuName}</h4>
                  <p className="menu-advice">{recommendedMenu.adviceText}</p>
                  <Link to="/member/menu" className="menu-btn">
                    Xem chi tiết <BookOpen size={16} />
                  </Link>
                </>
              ) : (
                <div className="no-menu">
                  <Heart className="no-menu-icon" />
                  <p>Chưa có thực đơn phù hợp</p>
                  <Link to="/member/menu" className="create-menu-btn">
                    Tạo thực đơn
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h3>Hành động nhanh</h3>
        <div className="action-grid">
          <Link to="/member/daily-log" className="action-card">
            <div className="action-icon">
              <Calendar />
            </div>
            <div className="action-info">
              <h4>Ghi nhật ký</h4>
              <p>Thêm món ăn hôm nay</p>
            </div>
            <PlusCircle className="action-arrow" />
          </Link>

          <Link to="/member/menu" className="action-card">
            <div className="action-icon">
              <BookOpen />
            </div>
            <div className="action-info">
              <h4>Xem thực đơn</h4>
              <p>Thực đơn cá nhân hóa</p>
            </div>
            <PlusCircle className="action-arrow" />
          </Link>

          <Link to="/member/profile" className="action-card">
            <div className="action-icon">
              <User />
            </div>
            <div className="action-info">
              <h4>Hồ sơ cá nhân</h4>
              <p>Cập nhật thông tin</p>
            </div>
            <PlusCircle className="action-arrow" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

