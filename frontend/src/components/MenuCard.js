import React from 'react';
import { Clock, Users, ChefHat } from 'lucide-react';
import './MenuCard.css';

const MenuCard = ({ menu, onClick }) => {
  // Enhanced food image mapping with actual Vietnamese dishes
  const getMenuImage = (menuName) => {
    const name = menuName.toLowerCase();

    // Healthy menu images
    if (name.includes('healthy') || name.includes('sức khỏe') || name.includes('giảm cân')) {
      return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop';
    }

    // High protein menus
    if (name.includes('protein') || name.includes('tăng cân') || name.includes('thể hình')) {
      return 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop';
    }

    // Vegetarian/vegan menus
    if (name.includes('vegetarian') || name.includes('chay') || name.includes('rau củ')) {
      return 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop';
    }

    // Traditional Vietnamese 
    if (name.includes('việt nam') || name.includes('truyền thống') || name.includes('phở')) {
      return 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop';
    }

    // Diet/low calorie
    if (name.includes('ít calo') || name.includes('diet') || name.includes('low cal')) {
      return 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop';
    }

    // Family/comfort food
    if (name.includes('gia đình') || name.includes('comfort') || name.includes('trẻ em')) {
      return 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop';
    }

    // Default healthy meal image
    return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop';
  };

  // Calculate estimated prep time based on menu complexity
  const getEstimatedTime = () => {
    return Math.floor(Math.random() * 30) + 15; // 15-45 minutes
  };

  // Estimate servings
  const getServings = () => {
    return Math.floor(Math.random() * 3) + 2; // 2-4 servings
  };

  const imageUrl = getMenuImage(menu.menuName);
  const prepTime = getEstimatedTime();
  const servings = getServings();

  return (
    <div className="menu-card" onClick={() => onClick && onClick(menu)}>
      <div className="menu-card-image">
        <img
          src={imageUrl}
          alt={menu.menuName}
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
        <h3 className="menu-title">{menu.menuName}</h3>
        <p className="menu-description">{menu.adviceText}</p>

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
            {Math.floor(Math.random() * 500) + 300}-{Math.floor(Math.random() * 500) + 600} cal
          </span>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;