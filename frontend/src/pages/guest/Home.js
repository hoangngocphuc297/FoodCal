import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calculator,
  BookOpen,
  Calendar,
  ShoppingCart,
  ArrowRight,
  Users,
  Trophy,
  TrendingUp
} from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>
            Quản lý dinh dưỡng
          </h1>
          <p className="hero-subtitle">
            Theo dõi chế độ ăn, tính BMI và nhận thực đơn phù hợp với cơ thể.
            Bắt đầu hành trình sức khỏe ngay hôm nay.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary">
              Bắt đầu miễn phí
              <ArrowRight className="icon" />
            </Link>
            <Link to="/foods" className="btn btn-secondary">
              Khám phá thực phẩm
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <Users className="icon" />
              <div>
                <span className="number">10,000+</span>
                <span className="label">Người dùng</span>
              </div>
            </div>
            <div className="stat">
              <Trophy className="icon" />
              <div>
                <span className="number">5,000+</span>
                <span className="label">Thành công</span>
              </div>
            </div>
            <div className="stat">
              <TrendingUp className="icon" />
              <div>
                <span className="number">95%</span>
                <span className="label">Hài lòng</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-image">

          <div className="floating-card card-2">
            <Calendar className="icon" />
            <span>Calories: 1,850</span>
          </div>
          <div className="floating-card card-3">
            <BookOpen className="icon" />
            <span>Thực đơn healthy</span>
          </div>
        </div>
      </section >

      <section className="features">
        <div className="features-header">
          <h2>Tính năng nổi bật</h2>
          <p>Những công cụ mạnh mẽ giúp bạn đạt mục tiêu sức khỏe</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Calculator />
            </div>
            <h3>Tính BMI & TDEE</h3>
            <p>Tính chỉ số BMI và lượng calories tiêu thụ hằng ngày phù hợp với cơ thể bạn</p>
            <Link to="/bmi-calculator" className="feature-link">
              Tính ngay <ArrowRight className="icon" />
            </Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <Calendar />
            </div>
            <h3>Nhật ký ăn uống</h3>
            <p>Ghi lại những gì bạn ăn mỗi ngày, theo dõi dinh dưỡng chi tiết</p>
            <Link to="/register" className="feature-link">
              Bắt đầu <ArrowRight className="icon" />
            </Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <BookOpen />
            </div>
            <h3>Thực đơn cá nhân hóa</h3>
            <p>Nhận thực đơn dựa trên BMI, mục tiêu và sở thích của bạn</p>
            <Link to="/register" className="feature-link">
              Khám phá <ArrowRight className="icon" />
            </Link>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <ShoppingCart />
            </div>
            <h3>Danh sách mua sắm</h3>
            <p>Tạo danh sách mua sắm từ thực đơn tự động, tiết kiệm thời gian</p>
            <Link to="/register" className="feature-link">
              Tạo ngay <ArrowRight className="icon" />
            </Link>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-content">
          <h2>Sẵn sàng thay đổi cuộc sống?</h2>
          <p>Hàng ngàn người đã tin tưởng và đạt được mục tiêu sức khỏe với FoodCal</p>
          <Link to="/register" className="btn btn-large">
            Đăng ký miễn phí ngay
            <ArrowRight className="icon" />
          </Link>
        </div>
      </section>
    </div >
  );
};

export default Home;

