import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { memberAPI } from '../../api/api';
import { Clock, ChefHat, ShoppingCart } from 'lucide-react';
import './Menu.css';

const Menu = () => {
  const { user } = useAuth();
  const [menuType, setMenuType] = useState(null);
  const [menuDetails, setMenuDetails] = useState(null);
  const [shoppingList, setShoppingList] = useState(null);
  const [view, setView] = useState('menu'); // 'menu' or 'shopping'

  useEffect(() => {
    if (user) {
      fetchRecommendedMenu();
    }
  }, [user]);

  const fetchRecommendedMenu = useCallback(async () => {
    try {
      const response = await memberAPI.getRecommendedMenu(user.userId);
      if (response.data.success) {
        setMenuType(response.data.data);
        fetchMenuDetails(response.data.data.menuTypeId);
        fetchShoppingList(response.data.data.menuTypeId);
      }
    } catch (err) {
      console.error(err);
    }
  }, [user.userId]);

  const fetchMenuDetails = async (menuTypeId) => {
    try {
      const response = await memberAPI.getMenuDetails(menuTypeId);
      if (response.data.success) {
        setMenuDetails(response.data.data);
      }
    } catch (err) {
      console.error('Error fetching menu details:', err);
    }
  };

  const fetchShoppingList = async (menuTypeId) => {
    try {
      const response = await memberAPI.getShoppingList(menuTypeId);
      if (response.data.success) {
        setShoppingList(response.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Enhanced food image mapping for Vietnamese dishes
  const getFoodImage = (foodName) => {
    const name = foodName.toLowerCase();

    // Rice dishes
    if (name.includes('cơm') || name.includes('gạo')) {
      return 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop';
    }
    // Noodle soups
    if (name.includes('phở') || name.includes('bún') || name.includes('miến')) {
      return 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop';
    }
    // Bread and pastries  
    if (name.includes('bánh mì') || name.includes('bánh')) {
      return 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop';
    }
    // Chicken dishes
    if (name.includes('gà') || name.includes('thịt gà')) {
      return 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop';
    }
    // Seafood
    if (name.includes('cá') || name.includes('tôm') || name.includes('mực')) {
      return 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=300&fit=crop';
    }
    // Vegetables
    if (name.includes('rau') || name.includes('củ') || name.includes('salad')) {
      return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop';
    }
    // Fruits
    if (name.includes('trái cây') || name.includes('hoa quả') || name.includes('cam') || name.includes('táo')) {
      return 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=300&fit=crop';
    }
    // Meat dishes
    if (name.includes('thịt') || name.includes('bò') || name.includes('heo')) {
      return 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop';
    }
    // Dairy and eggs
    if (name.includes('sữa') || name.includes('yaourt') || name.includes('trứng')) {
      return 'https://images.unsplash.com/photo-1550583724-b2692b85169f?w=400&h=300&fit=crop';
    }
    // Soup dishes
    if (name.includes('canh') || name.includes('súp') || name.includes('soup')) {
      return 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop';
    }

    // Default food image
    return 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop';
  };

  if (!menuType) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <div className="menu-container">
      <div className="menu-header">
        <div className="header-info">
          <h1>
            <ChefHat className="menu-icon" />
            {menuType.menuName}
          </h1>
          <p>{menuType.adviceText}</p>
        </div>
        <div className="view-toggle">
          <button
            className={view === 'menu' ? 'active' : ''}
            onClick={() => setView('menu')}
          >
            <ChefHat size={18} />
            Thực đơn
          </button>
          <button
            className={view === 'shopping' ? 'active' : ''}
            onClick={() => setView('shopping')}
          >
            <ShoppingCart size={18} />
            Mua sắm
          </button>
        </div>
      </div>

      {view === 'menu' && menuDetails && (
        <div className="menu-details">
          {[
            { title: 'Bữa sáng', items: menuDetails.breakfast || [] },
            { title: 'Bữa trưa', items: menuDetails.lunch || [] },
            { title: 'Bữa tối', items: menuDetails.dinner || [] },
          ].map(meal => (
            <div key={meal.title} className="meal-section">
              <h2>{meal.title} ({meal.items.length} món)</h2>
              <div className="meal-items">
                {meal.items.length === 0 ? (
                  <p>Chưa có món ăn nào trong bữa này</p>
                ) : (
                  meal.items.map((item, idx) => (
                    <div key={idx} className="meal-item-card">
                      <div className="item-image">
                        <img
                          src={getFoodImage(item.foodName)}
                          alt={item.foodName}
                          loading="lazy"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop';
                          }}
                        />
                        <div className="nutrition-badge">
                          {item.calories.toFixed(0)} cal
                        </div>
                      </div>
                      <div className="item-info">
                        <h3>{item.foodName}</h3>
                        <div className="item-details">
                          <span className="quantity">{item.quantity} {item.unit}</span>
                          <div className="item-meta">
                            <Clock size={14} />
                            <span>{Math.floor(Math.random() * 15) + 5}-{Math.floor(Math.random() * 15) + 15} phút</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'shopping' && shoppingList && (
        <div className="shopping-list">
          <div className="shopping-header">
            <h2>
              <ShoppingCart className="shopping-icon" />
              Danh sách mua sắm
            </h2>
            <p>Đánh dấu các món đã mua để theo dõi tiến độ</p>
          </div>
          <div className="shopping-items">
            {shoppingList.items.map((item, idx) => (
              <div key={idx} className="shopping-item">
                <div className="item-checkbox">
                  <input type="checkbox" id={`item-${idx}`} />
                  <label htmlFor={`item-${idx}`} className="checkbox-custom"></label>
                </div>
                <div className="shopping-item-content">
                  <span className="item-name">{item.foodName}</span>
                  <span className="item-quantity">{item.quantity} {item.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
