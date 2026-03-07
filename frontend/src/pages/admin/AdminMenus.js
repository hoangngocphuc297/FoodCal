import React, { useState, useEffect } from 'react';
import { adminAPI, guestAPI } from '../../api/api';
import {
  Plus,
  Edit3,
  Trash2,
  Save,
  X,
  MenuSquare,
  Clock,
  ChefHat
} from 'lucide-react';
import './AdminMenus.css';

const AdminMenus = () => {
  const [menuTypes, setMenuTypes] = useState([]);
  const [foods, setFoods] = useState([]);
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [menuDetails, setMenuDetails] = useState([]);
  const [showMenuForm, setShowMenuForm] = useState(false);
  const [showDetailForm, setShowDetailForm] = useState(false);
  const [editingMenu, setEditingMenu] = useState(null);

  const [menuFormData, setMenuFormData] = useState({
    menuName: '',
    bmiMin: '',
    bmiMax: '',
    adviceText: ''
  });

  const [detailFormData, setDetailFormData] = useState({
    foodId: '',
    mealSession: 'Sáng',
    quantity: ''
  });

  useEffect(() => {
    fetchMenuTypes();
    fetchFoods();
  }, []);

  useEffect(() => {
    if (selectedMenu) {
      fetchMenuDetails(selectedMenu.menuTypeId);
    }
  }, [selectedMenu]);

  const fetchMenuTypes = async () => {
    try {
      const response = await adminAPI.getAllMenuTypes();
      if (response.data.success) {
        setMenuTypes(response.data.data);
        if (response.data.data.length > 0) {
          setSelectedMenu(response.data.data[0]);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchFoods = async () => {
    try {
      const response = await guestAPI.getAllFoods();
      if (response.data.success) {
        setFoods(response.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMenuDetails = async (menuTypeId) => {
    try {
      const response = await adminAPI.getMenuDetailsForAdmin(menuTypeId);
      if (response.data.success) {
        // Group by meal session for display
        const grouped = response.data.data.reduce((acc, detail) => {
          const session = detail.mealSession;
          if (!acc[session]) acc[session] = [];
          acc[session].push(detail);
          return acc;
        }, {});
        setMenuDetails(grouped);
      }
    } catch (err) {
      console.error('Error fetching admin menu details:', err);
    }
  };

  const handleMenuSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...menuFormData,
        bmiMin: parseFloat(menuFormData.bmiMin),
        bmiMax: parseFloat(menuFormData.bmiMax)
      };

      if (editingMenu) {
        await adminAPI.updateMenuType(editingMenu.menuTypeId, data);
        alert('Cập nhật thực đơn thành công!');
      } else {
        await adminAPI.createMenuType(data);
        alert('Tạo thực đơn mới thành công!');
      }

      setShowMenuForm(false);
      setEditingMenu(null);
      setMenuFormData({ menuName: '', bmiMin: '', bmiMax: '', adviceText: '' });
      fetchMenuTypes();
    } catch (err) {
      alert('Lỗi khi lưu thực đơn!');
      console.error(err);
    }
  };

  const handleDetailSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        menuTypeId: selectedMenu.menuTypeId,
        foodId: parseInt(detailFormData.foodId),
        mealSession: detailFormData.mealSession,
        quantity: parseFloat(detailFormData.quantity)
      };

      await adminAPI.addMenuDetail(data);
      alert('Thêm món ăn vào thực đơn thành công!');
      setShowDetailForm(false);
      setDetailFormData({ foodId: '', mealSession: 'Sáng', quantity: '' });
      fetchMenuDetails(selectedMenu.menuTypeId);
    } catch (err) {
      alert('Lỗi khi thêm món ăn!');
      console.error(err);
    }
  };

  const handleDeleteMenu = async (menuId) => {
    if (!window.confirm('Bạn có chắc muốn xóa thực đơn này?')) return;

    try {
      await adminAPI.deleteMenuType(menuId);
      alert('Xóa thực đơn thành công!');
      fetchMenuTypes();
      setSelectedMenu(null);
    } catch (err) {
      alert('Lỗi khi xóa thực đơn!');
      console.error(err);
    }
  };

  const handleDeleteDetail = async (detailId) => {
    if (!window.confirm('Bạn có chắc muốn xóa món ăn này khỏi thực đơn?')) return;

    try {
      await adminAPI.deleteMenuDetail(detailId);
      alert('Xóa thành công!');
      fetchMenuDetails(selectedMenu.menuTypeId);
    } catch (err) {
      alert('Lỗi khi xóa!');
      console.error(err);
    }
  };

  const startEditMenu = (menu) => {
    setEditingMenu(menu);
    setMenuFormData({
      menuName: menu.menuName,
      bmiMin: menu.bmiMin.toString(),
      bmiMax: menu.bmiMax.toString(),
      adviceText: menu.adviceText
    });
    setShowMenuForm(true);
  };

  const getBMICategory = (bmiMin, bmiMax) => {
    if (bmiMax < 18.5) return { text: 'Gầy', color: 'blue' };
    if (bmiMin >= 23) return { text: 'Thừa cân', color: 'red' };
    return { text: 'Bình thường', color: 'green' };
  };

  return (
    <div className="admin-menus">
      <div className="menus-header">
        <h1>
          <MenuSquare className="page-icon" />
          Quản lý thực đơn mẫu
        </h1>
        <button
          className="btn-primary"
          onClick={() => setShowMenuForm(true)}
        >
          <Plus size={18} />
          Tạo thực đơn mới
        </button>
      </div>

      <div className="menus-content">
        <div className="menu-types-panel">
          <h2>Danh sách thực đơn</h2>
          <div className="menu-types-list">
            {menuTypes.map(menu => {
              const category = getBMICategory(menu.bmiMin, menu.bmiMax);
              return (
                <div
                  key={menu.menuTypeId}
                  className={`menu-type-card ${selectedMenu?.menuTypeId === menu.menuTypeId ? 'active' : ''}`}
                  onClick={() => setSelectedMenu(menu)}
                >
                  <div className="menu-type-header">
                    <h3>{menu.menuName}</h3>
                    <div className="menu-actions">
                      <button
                        className="btn-icon btn-edit"
                        onClick={(e) => { e.stopPropagation(); startEditMenu(menu); }}
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        className="btn-icon btn-delete"
                        onClick={(e) => { e.stopPropagation(); handleDeleteMenu(menu.menuTypeId); }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="menu-type-info">
                    <span className={`bmi-range ${category.color}`}>
                      BMI: {menu.bmiMin} - {menu.bmiMax} ({category.text})
                    </span>
                    <p>{menu.adviceText}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="menu-details-panel">
          {selectedMenu ? (
            <>
              <div className="details-header">
                <h2>{selectedMenu.menuName}</h2>
                <button
                  className="btn-primary"
                  onClick={() => setShowDetailForm(true)}
                >
                  <Plus size={18} />
                  Thêm món ăn
                </button>
              </div>

              <div className="meal-sessions">
                {['Sáng', 'Trưa', 'Tối'].map(session => (
                  <div key={session} className="meal-session">
                    <div className="session-header">
                      <Clock className="session-icon" />
                      <h3>Bữa {session.toLowerCase()}</h3>
                      <span className="meal-count">
                        {menuDetails[session]?.length || 0} món
                      </span>
                    </div>

                    <div className="meal-items">
                      {menuDetails[session]?.map(detail => (
                        <div key={detail.detailId} className="meal-item">
                          <div className="item-info">
                            <h4>{detail.foodName}</h4>
                            <p>{detail.quantity} {detail.unit}</p>
                            <span className="food-id">ID: {detail.foodId}</span>
                          </div>
                          <button
                            className="btn-icon btn-delete"
                            onClick={() => handleDeleteDetail(detail.detailId)}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      )) || []}

                      {(!menuDetails[session] || menuDetails[session].length === 0) && (
                        <div className="empty-meal">
                          <ChefHat className="empty-icon" />
                          <p>Chưa có món ăn nào cho bữa {session.toLowerCase()}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="no-menu-selected">
              <MenuSquare className="empty-icon" />
              <h3>Chọn thực đơn để xem chi tiết</h3>
              <p>Chọn một thực đơn từ danh sách bên trái để quản lý các món ăn</p>
            </div>
          )}
        </div>
      </div>

      {/* Menu Form Modal */}
      {showMenuForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingMenu ? 'Chỉnh sửa thực đơn' : 'Tạo thực đơn mới'}</h3>
              <button
                className="btn-icon"
                onClick={() => {
                  setShowMenuForm(false);
                  setEditingMenu(null);
                  setMenuFormData({ menuName: '', bmiMin: '', bmiMax: '', adviceText: '' });
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleMenuSubmit} className="menu-form">
              <div className="form-group">
                <label>Tên thực đơn *</label>
                <input
                  type="text"
                  value={menuFormData.menuName}
                  onChange={(e) => setMenuFormData({ ...menuFormData, menuName: e.target.value })}
                  placeholder="VD: Thực đơn giảm cân"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>BMI tối thiểu *</label>
                  <input
                    type="number"
                    step="0.1"
                    value={menuFormData.bmiMin}
                    onChange={(e) => setMenuFormData({ ...menuFormData, bmiMin: e.target.value })}
                    placeholder="VD: 18.5"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>BMI tối đa *</label>
                  <input
                    type="number"
                    step="0.1"
                    value={menuFormData.bmiMax}
                    onChange={(e) => setMenuFormData({ ...menuFormData, bmiMax: e.target.value })}
                    placeholder="VD: 25"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Lời khuyên *</label>
                <textarea
                  value={menuFormData.adviceText}
                  onChange={(e) => setMenuFormData({ ...menuFormData, adviceText: e.target.value })}
                  placeholder="Nhập lời khuyên cho người dùng về thực đơn này..."
                  rows="3"
                  required
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowMenuForm(false)}>
                  Hủy
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={18} />
                  {editingMenu ? 'Cập nhật' : 'Tạo mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Form Modal */}
      {showDetailForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Thêm món ăn vào {selectedMenu?.menuName}</h3>
              <button
                className="btn-icon"
                onClick={() => {
                  setShowDetailForm(false);
                  setDetailFormData({ foodId: '', mealSession: 'Sáng', quantity: '' });
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleDetailSubmit} className="detail-form">
              <div className="form-group">
                <label>Món ăn *</label>
                <select
                  value={detailFormData.foodId}
                  onChange={(e) => setDetailFormData({ ...detailFormData, foodId: e.target.value })}
                  required
                >
                  <option value="">-- Chọn món ăn --</option>
                  {foods.map(food => (
                    <option key={food.foodId} value={food.foodId}>
                      {food.name} ({food.unit})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Bữa ăn *</label>
                <select
                  value={detailFormData.mealSession}
                  onChange={(e) => setDetailFormData({ ...detailFormData, mealSession: e.target.value })}
                  required
                >
                  <option value="Sáng">Bữa sáng</option>
                  <option value="Trưa">Bữa trưa</option>
                  <option value="Tối">Bữa tối</option>
                </select>
              </div>

              <div className="form-group">
                <label>Số lượng *</label>
                <input
                  type="number"
                  step="0.1"
                  value={detailFormData.quantity}
                  onChange={(e) => setDetailFormData({ ...detailFormData, quantity: e.target.value })}
                  placeholder="VD: 1, 1.5, 100"
                  required
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowDetailForm(false)}>
                  Hủy
                </button>
                <button type="submit" className="btn-primary">
                  <Plus size={18} />
                  Thêm vào thực đơn
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMenus;