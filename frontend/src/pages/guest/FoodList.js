import React, { useState, useEffect, useCallback } from 'react';
import { Search, Grid, List, Loader } from 'lucide-react';
import { guestAPI } from '../../api/api';
import FoodCard from '../../components/FoodCard';
import './FoodList.css';

const FoodList = () => {
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = {
    all: 'Tất cả',
    'main': 'Món chính',
    'vegetable': 'Rau củ',
    'fruit': 'Trái cây',
    'meat': 'Thịt cá',
    'dairy': 'Sữa & trứng',
    'grain': 'Ngũ cốc'
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  useEffect(() => {
    filterFoods();
  }, [searchTerm, foods, selectedCategory]);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      const response = await guestAPI.getAllFoods();
      if (response.data.success) {
        setFoods(response.data.data);
        setFilteredFoods(response.data.data);
      } else {
        setError('Không thể tải danh sách thực phẩm');
      }
    } catch (err) {
      setError('Có lỗi xảy ra khi tải dữ liệu');
      console.error('Error fetching foods:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterFoods = useCallback(() => {
    let filtered = foods;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(food =>
        getCategoryFromName(food.name) === selectedCategory
      );
    }

    // Filter by search term
    if (searchTerm.trim()) {
      filtered = filtered.filter(food =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        food.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredFoods(filtered);
  }, [foods, selectedCategory, searchTerm]);

  const getCategoryFromName = (name) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes('cơm') || lowerName.includes('phở') || lowerName.includes('bún')) return 'main';
    if (lowerName.includes('rau') || lowerName.includes('củ')) return 'vegetable';
    if (lowerName.includes('trái cây') || lowerName.includes('quả')) return 'fruit';
    if (lowerName.includes('thịt') || lowerName.includes('cá') || lowerName.includes('gà')) return 'meat';
    if (lowerName.includes('sữa') || lowerName.includes('trứng')) return 'dairy';
    if (lowerName.includes('gạo') || lowerName.includes('yến mạch')) return 'grain';
    return 'main';
  };

  const handleSearch = async (keyword) => {
    if (!keyword.trim()) {
      filterFoods();
      return;
    }

    try {
      const response = await guestAPI.searchFoods(keyword);
      if (response.data.success) {
        setFilteredFoods(response.data.data);
      }
    } catch (err) {
      console.error('Search error:', err);
    }
  };

  if (loading) {
    return (
      <div className="food-list-loading">
        <Loader className="spinner" size={48} />
        <p>Đang tải thực phẩm...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="food-list-error">
        <h2>Oops! Có lỗi xảy ra</h2>
        <p>{error}</p>
        <button onClick={fetchFoods} className="retry-btn">
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <div className="food-list-container">
      <div className="food-list-header">
        <div className="header-content">
          <h1>Khám phá thực phẩm</h1>
          <p>Tìm hiểu thông tin dinh dưỡng của hàng nghìn món ăn</p>
        </div>

        <div className="search-controls">
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Tìm kiếm thực phẩm..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                handleSearch(e.target.value);
              }}
            />
          </div>

          <div className="view-controls">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <Grid size={20} />
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <List size={20} />
            </button>
          </div>
        </div>

        <div className="filter-tabs">
          {Object.entries(categories).map(([key, label]) => (
            <button
              key={key}
              className={`filter-tab ${selectedCategory === key ? 'active' : ''}`}
              onClick={() => setSelectedCategory(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="food-list-content">
        <div className="results-header">
          <span className="results-count">
            {filteredFoods.length} món ăn
            {searchTerm && ` cho "${searchTerm}"`}
          </span>
        </div>

        {filteredFoods.length > 0 ? (
          <div className={`food-grid ${viewMode}`}>
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.foodId}
                food={food}
                showAddButton={false}
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <div className="no-results-icon">🍽️</div>
            <h3>Không tìm thấy món ăn nào</h3>
            <p>
              {searchTerm
                ? `Thử tìm kiếm với từ khóa khác hoặc xem tất cả món ăn`
                : 'Danh sách thực phẩm đang được cập nhật'
              }
            </p>
            {searchTerm && (
              <button onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }} className="clear-search-btn">
                Xem tất cả món ăn
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodList;

