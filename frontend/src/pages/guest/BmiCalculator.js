import React, { useState } from 'react';
import { guestAPI } from '../../api/api';
import './BmiCalculator.css';

const BmiCalculator = () => {
  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    age: '',
    gender: 'Nam',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await guestAPI.calculateBmi({
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight),
        age: parseInt(formData.age),
        gender: formData.gender,
      });

      if (response.data.success) {
        setResult(response.data.data);
      }
    } catch (err) {
      alert('Tính toán thất bại');
    } finally {
      setLoading(false);
    }
  };

  const getBmiColor = (status) => {
    switch (status) {
      case 'Thiếu cân': return '#3498db';
      case 'Bình thường': return '#2ecc71';
      case 'Thừa cân': return '#f39c12';
      case 'Béo phì': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  return (
    <div className="bmi-container">
      <div className="bmi-box">
        <h1>Tính toán BMI</h1>
        <p className="subtitle">Tính chỉ số khối cơ thể và nhận lời khuyên về dinh dưỡng</p>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Chiều cao (cm)</label>
              <input
                type="number"
                name="height"
                value={formData.height}
                onChange={handleChange}
                required
                min="100"
                max="250"
                placeholder="170"
              />
            </div>

            <div className="form-group">
              <label>Cân nặng (kg)</label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                required
                min="30"
                max="200"
                placeholder="70"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Tuổi</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                min="10"
                max="100"
                placeholder="25"
              />
            </div>

            <div className="form-group">
              <label>Giới tính</label>
              <select name="gender" value={formData.gender} onChange={handleChange}>
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-calculate" disabled={loading}>
            {loading ? 'Đang tính...' : 'Tính BMI'}
          </button>
        </form>

        {result && (
          <div className="result-box">
            <div className="bmi-result" style={{ borderColor: getBmiColor(result.status) }}>
              <h2>BMI của bạn</h2>
              <div className="bmi-value" style={{ color: getBmiColor(result.status) }}>
                {result.bmi.toFixed(2)}
              </div>
              <div className="bmi-status" style={{ backgroundColor: getBmiColor(result.status) }}>
                {result.status}
              </div>
            </div>

            <div className="calories-info">
              <h3>Calories đề xuất</h3>
              <p className="calories-value">{Math.round(result.targetCalories)} cal/ngày</p>
              <p className="calories-desc">
                Đây là lượng calories cần thiết mỗi ngày dựa trên BMI và mục tiêu của bạn
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BmiCalculator;
