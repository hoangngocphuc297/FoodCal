import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { memberAPI, guestAPI } from '../../api/api';
import './DailyLog.css';

const DailyLog = () => {
  const { user } = useAuth();
  const [foods, setFoods] = useState([]);
  const [selectedFood, setSelectedFood] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [mealSession, setMealSession] = useState('Sáng');
  const [summary, setSummary] = useState(null);
  const [date] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchFoods();
    fetchSummary();
  }, []);

  const fetchFoods = async () => {
    try {
      const response = await guestAPI.getAllFoods();
      if (response.data.success) {
        setFoods(response.data.data);
        if (response.data.data.length > 0) {
          setSelectedFood(response.data.data[0].foodId);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSummary = useCallback(async () => {
    try {
      const response = await memberAPI.getDailySummary(user.userId, date);
      if (response.data.success) {
        setSummary(response.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  }, [user.userId, date]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await memberAPI.logFood({
        userId: user.userId,
        foodId: parseInt(selectedFood),
        mealSession,
        quantity: parseFloat(quantity),
        eatDate: date,
      });
      alert('Ghi nhật ký thành công!');
      fetchSummary();
      setQuantity(1);
    } catch (err) {
      alert('Ghi nhật ký thất bại!');
    }
  };

  const handleDelete = async (logId) => {
    if (!window.confirm('Xóa nhật ký này?')) return;
    try {
      await memberAPI.deleteLog(logId);
      alert('Đã xóa!');
      fetchSummary();
    } catch (err) {
      alert('Xóa thất bại!');
    }
  };

  return (
    <div className="daily-log-container">
      <h1>Nhật ký ăn uống</h1>

      <div className="log-grid">
        <div className="log-form-card">
          <h2>Thêm món ăn</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Thực phẩm</label>
              <select value={selectedFood} onChange={(e) => setSelectedFood(e.target.value)}>
                {foods.map(food => (
                  <option key={food.foodId} value={food.foodId}>
                    {food.name} ({food.calories} cal/{food.unit})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Bữa ăn</label>
                <select value={mealSession} onChange={(e) => setMealSession(e.target.value)}>
                  <option value="Sáng">Sáng</option>
                  <option value="Trưa">Trưa</option>
                  <option value="Tối">Tối</option>
                  <option value="Phụ">Phụ</option>
                </select>
              </div>

              <div className="form-group">
                <label>Số lượng</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  min="0.1"
                  step="0.1"
                />
              </div>
            </div>

            <button type="submit" className="btn-submit">Thêm</button>
          </form>
        </div>

        {summary && (
          <div className="summary-card">
            <h2>Tổng kết hôm nay</h2>
            <div className="summary-progress">
              <div className="progress-circle">
                <span className="current">{summary.totalCalories.toFixed(0)}</span>
                <span style={{ color: '#e8e9ec' }} className="target" >/{summary.targetCalories.toFixed(0)} cal</span>
              </div>
            </div>
            <div className="macros-summary">
              <div className="macro">
                <span className="label">Protein</span>
                <span className="value">{summary.totalProtein.toFixed(1)}g</span>
              </div>
              <div className="macro">
                <span className="label">Fat</span>
                <span className="value">{summary.totalFat.toFixed(1)}g</span>
              </div>
              <div className="macro">
                <span className="label">Carbs</span>
                <span className="value">{summary.totalCarbs.toFixed(1)}g</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {summary && summary.logs.length > 0 && (
        <div className="logs-list">
          <h2>Các món đã ăn</h2>
          <div className="meals-section">
            {['Sáng', 'Trưa', 'Tối', 'Phụ'].map(meal => {
              const mealLogs = summary.logs.filter(log => log.mealSession === meal);
              if (mealLogs.length === 0) return null;

              return (
                <div key={meal} className="meal-group">
                  <h3>{meal}</h3>
                  {mealLogs.map(log => (
                    <div key={log.logId} className="log-item">
                      <div className="log-info">
                        <span className="food-name">{log.foodName}</span>
                        <span className="quantity">{log.quantity} {log.unit}</span>
                      </div>
                      <div className="log-actions">
                        <span className="calories">{log.totalCalories.toFixed(0)} cal</span>
                        <button onClick={() => handleDelete(log.logId)} className="btn-delete">×</button>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyLog;
