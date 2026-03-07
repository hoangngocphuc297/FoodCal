import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../api/api';
import { Plus, Edit3, Trash2, Save, X, Utensils } from 'lucide-react';
import FoodCard from '../../components/FoodCard';
import './AdminFoods.css';

const AdminFoods = () => {
  const [foods, setFoods] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingFood, setEditingFood] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    imageUrl: '',
    unit: '',
    calories: '',
    protein: '',
    fat: '',
    carbs: '',
    description: ''
  });

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      console.log('Fetching foods...');
      const response = await adminAPI.getAllFoods();
      console.log('Fetch foods response:', response);
      if (response.data.success) {
        setFoods(response.data.data);
        console.log('Foods loaded:', response.data.data.length);
      }
    } catch (err) {
      console.error('Error fetching foods:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log('Form data before submit:', formData);

    try {
      const data = {
        ...formData,
        calories: parseFloat(formData.calories) || 0,
        protein: parseFloat(formData.protein) || 0,
        fat: parseFloat(formData.fat) || 0,
        carbs: parseFloat(formData.carbs) || 0,
      };

      console.log('Data being sent to API:', data);

      let response;
      if (editingFood) {
        response = await adminAPI.updateFood(editingFood.foodId, data);
        console.log('Update response:', response);
        alert('Cập nhật món ăn thành công!');
      } else {
        response = await adminAPI.createFood(data);
        console.log('Create response:', response);
        alert('Tạo món ăn mới thành công!');
      }

      setShowForm(false);
      setEditingFood(null);
      setFormData({ name: '', imageUrl: '', unit: '', calories: '', protein: '', fat: '', carbs: '', description: '' });
      fetchFoods();
    } catch (err) {
      console.error('Error details:', err);
      console.error('Error response:', err.response);
      alert(`Lỗi khi lưu món ăn: ${err.response?.data?.message || err.message}`);
    }
  };

  const handleDelete = async (foodId) => {
    if (!window.confirm('Bạn có chắc muốn xóa món ăn này?')) return;
    try {
      await adminAPI.deleteFood(foodId);
      alert('Đã xóa món ăn!');
      fetchFoods();
    } catch (err) {
      alert('Xóa thất bại!');
      console.error(err);
    }
  };

  const startEdit = (food) => {
    setEditingFood(food);
    setFormData({
      name: food.name,
      imageUrl: food.imageUrl || '',
      unit: food.unit,
      calories: food.calories.toString(),
      protein: food.protein.toString(),
      fat: food.fat.toString(),
      carbs: food.carbs.toString(),
      description: food.description || ''
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingFood(null);
    setFormData({ name: '', imageUrl: '', unit: '', calories: '', protein: '', fat: '', carbs: '', description: '' });
  };

  return (
    <div className="admin-foods">
      <div className="foods-header">
        <h1>
          <Utensils className="page-icon" />
          Quản lý kho thực phẩm
        </h1>
        <button
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Thêm món ăn mới
        </button>
      </div>

      <div className="foods-stats">
        <div className="stat-item">
          <span className="stat-number">{foods.length}</span>
          <span className="stat-label">Tổng món ăn</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{foods.filter(f => f.imageUrl).length}</span>
          <span className="stat-label">Có hình ảnh</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{new Set(foods.map(f => f.unit)).size}</span>
          <span className="stat-label">Đơn vị khác nhau</span>
        </div>
      </div>

      <div className="foods-grid">
        {foods.map(food => (
          <div key={food.foodId} className="food-item">
            <FoodCard food={food} />
            <div className="food-actions">
              <button
                className="btn-edit"
                onClick={() => startEdit(food)}
              >
                <Edit3 size={16} />
                Sửa
              </button>
              <button
                className="btn-delete"
                onClick={() => handleDelete(food.foodId)}
              >
                <Trash2 size={16} />
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingFood ? 'Chỉnh sửa món ăn' : 'Thêm món ăn mới'}</h3>
              <button
                className="btn-icon"
                onClick={resetForm}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="food-form">
              <div className="form-group">
                <label>Tên món ăn *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="VD: Cơm trắng, Phở bò..."
                  required
                />
              </div>

              <div className="form-group">
                <label>URL hình ảnh</label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-group">
                <label>Đơn vị tính *</label>
                <input
                  type="text"
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  placeholder="VD: bát, tô, gram, lạng, cái..."
                  required
                />
                <small>Lưu ý: Đơn vị tính rất quan trọng cho tính năng danh sách mua sắm</small>
              </div>

              <div className="nutrition-grid">
                <div className="form-group">
                  <label>Calories *</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.calories}
                    onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                    placeholder="VD: 130"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Protein (g) *</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.protein}
                    onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
                    placeholder="VD: 2.7"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Fat (g) *</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.fat}
                    onChange={(e) => setFormData({ ...formData, fat: e.target.value })}
                    placeholder="VD: 0.3"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Carbs (g) *</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.carbs}
                    onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
                    placeholder="VD: 28"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Mô tả</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Mô tả chi tiết về món ăn, cách chế biến..."
                  rows="3"
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={resetForm}>
                  Hủy
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={18} />
                  {editingFood ? 'Cập nhật' : 'Tạo mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFoods;
