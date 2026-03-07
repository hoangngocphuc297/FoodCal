import React from 'react';
import { Zap, Plus } from 'lucide-react';
import './FoodCard.css';

const FoodCard = ({ food, onSelect, showAddButton = false }) => {
  // Fallback images for different food categories
  const getFallbackImage = (foodName) => {
    const name = foodName.toLowerCase();

    // Vietnamese food images from Unsplash
    if (name.includes('cơm') || name.includes('gạo')) {
      return 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop';
    }
    if (name.includes('phở') || name.includes('bún')) {
      return 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=300&fit=crop';
    }
    if (name.includes('bánh mì') || name.includes('bánh')) {
      return 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop';
    }
    if (name.includes('gà') || name.includes('thịt gà')) {
      return 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop';
    }
    if (name.includes('cá') || name.includes('tôm')) {
      return 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=300&fit=crop';
    }
    if (name.includes('rau') || name.includes('củ')) {
      return 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop';
    }
    if (name.includes('trái cây') || name.includes('hoa quả')) {
      return 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=300&fit=crop';
    }
    if (name.includes('thịt') || name.includes('bò')) {
      return 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop';
    }
    if (name.includes('sữa') || name.includes('yaourt')) {
      return 'https://images.unsplash.com/photo-1550583724-b2692b85169f?w=400&h=300&fit=crop';
    }
    if (name.includes('trứng')) {
      return 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop';
    }

    // Default food image
    return 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop';
  };

  const imageUrl = food.imageUrl || getFallbackImage(food.name);

  return (
    <div className="food-card" onClick={() => onSelect && onSelect(food)}>
      <div className="food-image">
        <img
          src={imageUrl}
          alt={food.name}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop';
          }}
        />
        {showAddButton && (
          <button className="add-button" onClick={(e) => {
            e.stopPropagation();
            onSelect && onSelect(food);
          }}>
            <Plus size={20} />
          </button>
        )}
        <div className="calories-badge">
          <Zap size={16} />
          <span>{food.calories}</span>
        </div>
      </div>

      <div className="food-info">
        <h3>{food.name}</h3>
        <p className="food-description">{food.description}</p>

        <div className="food-nutrition">
          <div className="calories-main">
            <span className="calories-number">{food.calories}</span>
            <span className="calories-unit">cal/{food.unit}</span>
          </div>

          <div className="macros">
            <div className="macro protein">
              <span className="macro-label">P</span>
              <span className="macro-value">{food.protein}g</span>
            </div>
            <div className="macro fat">
              <span className="macro-label">F</span>
              <span className="macro-value">{food.fat}g</span>
            </div>
            <div className="macro carbs">
              <span className="macro-label">C</span>
              <span className="macro-value">{food.carbs}g</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
