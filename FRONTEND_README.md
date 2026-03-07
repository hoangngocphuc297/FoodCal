# FoodCal Frontend - React Application

## 📋 Giới thiệu

Frontend của hệ thống FoodCal được xây dựng bằng **React.js**, cung cấp giao diện người dùng thân thiện cho:
- Tra cứu món ăn và thông tin dinh dưỡng
- Tính toán BMI & TDEE
- Quản lý hồ sơ sức khỏe
- Theo dõi nhật ký ăn uống
- Xem gợi ý thực đơn
- Tạo danh sách đi chợ

## 🏗️ Cấu trúc dự án (Dự kiến)

```
src/
├── components/          # React Components
│   ├── common/          # Các component dùng chung
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Loading.jsx
│   │   └── ErrorMessage.jsx
│   ├── guest/           # Components cho Guest
│   │   ├── FoodSearch.jsx
│   │   ├── FoodDetail.jsx
│   │   └── BmiCalculator.jsx
│   ├── auth/            # Components đăng ký/đăng nhập
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   └── member/          # Components cho Member
│       ├── Profile.jsx
│       ├── DailyLog.jsx
│       ├── DailySummary.jsx
│       ├── MenuRecommendation.jsx
│       └── ShoppingList.jsx
├── pages/               # React Pages/Views
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── DashboardPage.jsx
│   ├── FoodSearchPage.jsx
│   └── MenuPage.jsx
├── services/            # API Service calls
│   ├── api.js           # Axios configuration
│   ├── authService.js
│   ├── foodService.js
│   ├── userService.js
│   ├── dailyLogService.js
│   └── menuService.js
├── context/             # React Context
│   └── AuthContext.jsx  # Authentication state
├── utils/               # Utilities
│   ├── constants.js
│   └── helpers.js
├── App.js               # Main App component
├── App.css              # Global styles
└── index.js             # Entry point
```

## 🛠️ Công nghệ sử dụng

- **React 18+**
- **React Router** - Routing
- **Axios** - HTTP Client
- **Context API** - State Management
- **CSS Modules / Styled Components** - Styling

## 📦 Cài đặt & Chạy

### 1. Cài đặt dependencies

```bash
cd foodcal-frontend
npm install
```

### 2. Cài đặt các thư viện bổ sung

```bash
npm install axios react-router-dom
npm install chart.js react-chartjs-2  # Cho biểu đồ
```

### 3. Cấu hình API Endpoint

Tạo file `.env` trong thư mục gốc:
```
REACT_APP_API_URL=http://localhost:8080/api
```

### 4. Chạy ứng dụng

```bash
npm start
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

## 🎨 Các màn hình chính

### 1. Màn hình Guest (Không đăng nhập)
- **Trang chủ:** Giới thiệu hệ thống, form tính BMI nhanh
- **Tra cứu món ăn:** Tìm kiếm và xem thông tin dinh dưỡng
- **Đăng nhập/Đăng ký:** Form authentication

### 2. Màn hình Member (Đã đăng nhập)
- **Dashboard:** Tổng quan tiến độ calo hôm nay
- **Hồ sơ:** Quản lý thông tin cá nhân, chỉ số sức khỏe
- **Nhật ký:** Ghi và theo dõi món ăn đã ăn
- **Thực đơn:** Xem gợi ý thực đơn dựa trên BMI
- **Danh sách mua:** Tạo shopping list từ thực đơn

### 3. Màn hình Admin
- **Quản lý món ăn:** Thêm/Sửa/Xóa món ăn
- **Quản lý thực đơn:** Tạo thực đơn mẫu

## 📱 Features

### ✅ Đã triển khai (Cấu trúc)
- [x] Cấu hình project cơ bản
- [x] Routing structure
- [x] API service layer

### 🚧 Đang phát triển
- [ ] UI Components
- [ ] Authentication flow
- [ ] Dashboard với charts
- [ ] Food tracking interface
- [ ] Menu recommendation

### 📝 Kế hoạch
- [ ] Responsive design cho mobile
- [ ] Dark mode
- [ ] PWA support
- [ ] Offline capability

## 🔗 Kết nối Backend

API Base URL: `http://localhost:8080/api`

Các endpoints được định nghĩa trong `/src/services/*.js`

## 🧪 Testing

```bash
npm test
```

## 🚀 Build Production

```bash
npm run build
```

Files sẽ được tạo trong thư mục `build/`

## 📦 Deploy

### Deploy lên Vercel:
```bash
npm install -g vercel
vercel
```

### Deploy lên Netlify:
```bash
npm run build
# Drag & drop folder build/ vào Netlify
```

## 🎯 Workflow người dùng

1. **Guest:** Vào trang chủ → Tính BMI → Xem kết quả → Được gợi ý đăng ký
2. **Register:** Nhập thông tin → Hệ thống tự tính BMI & Target Calories
3. **Member Login:** Vào Dashboard → Thấy progress bar calo hôm nay
4. **Tracking:** Tìm món ăn → Chọn bữa → Lưu → Calo tự trừ
5. **Menu:** Xem thực đơn gợi ý → Tạo shopping list → Đi chợ

## 🎨 Color Scheme (Đề xuất)

```css
:root {
  --primary-color: #4CAF50;      /* Xanh lá - Tượng trưng sức khỏe */
  --secondary-color: #FF9800;    /* Cam - Năng lượng */
  --success-color: #2196F3;      /* Xanh dương */
  --danger-color: #f44336;       /* Đỏ - Cảnh báo */
  --light-bg: #f5f5f5;
  --dark-text: #333333;
}
```

## 📧 Liên hệ

FoodCal Team - support@foodcal.com

---

**Note:** Đây là cấu trúc dự kiến. Các components và pages sẽ được phát triển dần dựa trên yêu cầu cụ thể.
