import React, { useMemo } from 'react';
import { Clock, Users, ChefHat } from 'lucide-react';
import './MenuCard.css';

const MenuCard = ({ menu, onClick }) => {

  // Map image based on menu name
  const getMenuImage = (menuName = '') => {
    const name = menuName.toLowerCase();

    if (name.includes('healthy') || name.includes('sức khỏe') || name.includes('giảm cân')) {
      return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop';
    }

    if (name.includes('protein') || name.includes('tăng cân') || name.includes('thể hình')) {
      return 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop';
    }

    if (name.includes('vegetarian') || name.includes('chay') || name.includes('rau củ')) {
      return 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop';
    }

    if (name.includes('việt nam') || name.includes('truyền thống') || name.includes('phở')) {
      return 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop';
    }

    if (name.includes('diet') || name.includes('ít calo') || name.includes('low cal')) {
      return 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop';
    }

    if (name.includes('gia đình') || name.includes('trẻ em')) {
      return 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop';
    }

    return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop';
  };

  // useMemo để tránh random lại mỗi lần render
  const prepTime = useMemo(() => Math.floor(Math.random() * 30) + 15, []);
  const servings = useMemo(() => Math.floor(Math.random() * 3) + 2, []);
  const calories = useMemo(() => ({
    min: Math.floor(Math.random() * 500) + 300,
    max: Math.floor(Math.random() * 500) + 600
  }), []);

  const imageUrl = getMenuImage(menu?.menuName);

  return (
    <div className="menu-card" onClick={() => onClick?.(menu)}>

      <div className="menu-card-image">
        <img
          src={imageUrl}
          alt={menu?.menuName || "Menu"}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop';
          }}
        />

        <div className="menu-badge">
          <ChefHat size={16} />
          <span>Đề xuất</span>
        </div>
      </div>

      <div className="menu-card-content">

        <h3 className="menu-title">{menu?.menuName}</h3>

        <p className="menu-description">
          {menu?.adviceText || "Thực đơn dinh dưỡng được đề xuất cho bạn"}
        </p>

        <div className="menu-meta">

          <div className="meta-item">
            <Clock size={16} />
            <span>{prepTime} phút</span>
          </div>

          <div className="meta-item">
            <Users size={16} />
            <span>{servings} phần</span>
          </div>

        </div>

        <div className="menu-calories">
          <span className="calories-label">Ước tính</span>
          <span className="calories-value">
            {calories.min}-{calories.max} cal
          </span>
        </div>

      </div>

    </div>
  );
};

export default MenuCard;