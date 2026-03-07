import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Guest APIs
export const guestAPI = {
  getAllFoods: () => api.get('/guest/foods'),
  searchFoods: (keyword) => api.get(`/guest/foods/search?keyword=${keyword}`),
  getFoodById: (id) => api.get(`/guest/foods/${id}`),
  calculateBmi: (data) => api.post('/guest/calculator/bmi', data),
};

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// Member APIs
export const memberAPI = {
  getProfile: (userId) => api.get(`/member/profile/${userId}`),
  updateProfile: (userId, data) => api.put(`/member/profile/${userId}`, data),

  logFood: (data) => api.post('/member/daily-log', data),
  getDailySummary: (userId, date) =>
    api.get(`/member/daily-log/summary?userId=${userId}&date=${date}`),
  deleteLog: (logId) => api.delete(`/member/daily-log/${logId}`),

  getAllMenuTypes: () => api.get('/member/menu/types'),
  getRecommendedMenu: (userId) =>
    api.get(`/member/menu/recommended?userId=${userId}`),
  getMenuDetails: (menuTypeId) =>
    api.get(`/member/menu/${menuTypeId}/details`),
  getShoppingList: (menuTypeId) =>
    api.get(`/member/menu/${menuTypeId}/shopping-list`),
};

// Admin APIs
export const adminAPI = {
  // Dashboard statistics
  getStats: () => api.get('/admin/stats'),

  // Foods management
  getAllFoods: () => api.get('/guest/foods'), // Use guest API for listing
  createFood: (data) => api.post('/admin/foods', data),
  updateFood: (foodId, data) => api.put(`/admin/foods/${foodId}`, data),
  deleteFood: (foodId) => api.delete(`/admin/foods/${foodId}`),

  // Menu management
  getAllMenuTypes: () => api.get('/member/menu/types'),
  createMenuType: (data) => api.post('/admin/menu-types', data),
  updateMenuType: (id, data) => api.put(`/admin/menu-types/${id}`, data),
  deleteMenuType: (id) => api.delete(`/admin/menu-types/${id}`),

  // Admin specific menu details - returns raw list for management
  getMenuDetailsForAdmin: (menuTypeId) => api.get(`/admin/menu-types/${menuTypeId}/details`),
  getMenuDetails: (menuTypeId) => api.get(`/member/menu/${menuTypeId}/details`), // Member API for preview
  addMenuDetail: (data) => api.post('/admin/menu-details', data),
  updateMenuDetail: (id, data) => api.put(`/admin/menu-details/${id}`, data),
  deleteMenuDetail: (id) => api.delete(`/admin/menu-details/${id}`),
};

export default api;
