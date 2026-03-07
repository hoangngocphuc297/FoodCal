# 🥗 FoodCal - Hệ thống Tư vấn Dinh dưỡng

![Status](https://img.shields.io/badge/status-active-success.svg)
![Java](https://img.shields.io/badge/Java-17-orange.svg)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.2-brightgreen.svg)
![React](https://img.shields.io/badge/React-18+-blue.svg)

## 📋 Mục lục
- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Kiến trúc hệ thống](#kiến-trúc-hệ-thống)
- [Cài đặt](#cài-đặt)
- [Sử dụng](#sử-dụng)
- [API Documentation](#api-documentation)
- [Screenshots](#screenshots)
- [Roadmap](#roadmap)

## 🎯 Giới thiệu

**FoodCal** là hệ thống tư vấn dinh dưỡng toàn diện, giúp người dùng:
- 🔍 Tra cứu thông tin dinh dưỡng của món ăn
- 📊 Tính toán BMI và lượng calo cần thiết hàng ngày (TDEE)
- 📝 Theo dõi nhật ký ăn uống
- 🍽️ Nhận gợi ý thực đơn tự động dựa trên chỉ số BMI
- 🛒 Tạo danh sách mua sắm thông minh

### Đối tượng sử dụng
- **Guest (Khách)**: Tra cứu món ăn, tính BMI nhanh
- **Member (Thành viên)**: Quản lý sức khỏe, theo dõi calo, xem thực đơn
- **Admin (Quản trị)**: Quản lý kho món ăn, thực đơn mẫu

## ✨ Tính năng chính

### 🔓 Cho Guest (Không cần đăng nhập)
- ✅ Tra cứu calo & dinh dưỡng món ăn
- ✅ Tìm kiếm món ăn theo tên
- ✅ Tính BMI & TDEE nhanh
- ✅ Nhận đánh giá tình trạng sức khỏe

### 👤 Cho Member (Đã đăng nhập)
- ✅ Đăng ký/Đăng nhập tài khoản
- ✅ Quản lý hồ sơ sức khỏe (lưu BMI, Target Calories)
- ✅ Ghi nhật ký ăn uống hàng ngày
- ✅ Xem dashboard theo dõi calo (Progress bar)
- ✅ Nhận gợi ý thực đơn tự động dựa trên BMI
- ✅ Xem thực đơn chi tiết theo ngày/bữa
- ✅ Tạo danh sách đi chợ (Smart Shopping List)
- ✅ Xem báo cáo lịch sử 7 ngày

### 👨‍💼 Cho Admin
- ✅ Quản lý kho món ăn (CRUD)
- ✅ Quản lý thực đơn mẫu
- ✅ Phân loại món theo BMI

## 🏗️ Kiến trúc hệ thống

### Tech Stack

**Backend:**
- Java 17
- Spring Boot 4.0.2
- Spring Data JPA
- MySQL 8.0
- Swagger/OpenAPI
- Lombok

**Frontend:**
- React 18+
- React Router
- Axios
- Context API

### Cấu trúc thư mục

```
FoodCal/
├── foodcal/                    # Backend Spring Boot
│   ├── src/main/java/com/foodcal/
│   │   ├── config/             # Cấu hình
│   │   ├── controller/         # REST Controllers
│   │   ├── dto/                # Data Transfer Objects
│   │   ├── entity/             # JPA Entities
│   │   ├── repository/         # JPA Repositories
│   │   ├── service/            # Business Logic
│   │   └── utils/              # Utilities
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── sample-data.sql     # Dữ liệu mẫu
│   ├── build.gradle.kts
│   └── README.md
│
├── foodcal-frontend/           # Frontend React (Đang phát triển)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── utils/
│   ├── package.json
│   └── README.md
│
└── README.md                   # File này
```

### Database Schema

**6 bảng chính:**

1. **tbl_admin** - Quản trị viên
2. **tbl_user** - Người dùng (có BMI, target_calories)
3. **tbl_food** - Kho món ăn (calories, protein, fat, carb)
4. **tbl_menu_type** - Loại thực đơn (gắn với bmi_min, bmi_max)
5. **tbl_menu_detail** - Chi tiết món trong thực đơn
6. **tbl_daily_log** - Nhật ký ăn uống

## 🚀 Cài đặt

### Yêu cầu hệ thống
- JDK 17+
- Node.js 16+
- MySQL 8.0+
- Gradle 8.0+

### 1. Clone repository

```bash
git clone <repository-url>
cd FoodCal
```

### 2. Setup Database

```sql
CREATE DATABASE FoodCalDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Import dữ liệu mẫu:
```bash
mysql -u root -p FoodCalDB < foodcal/src/main/resources/sample-data.sql
```

### 3. Setup Backend

```bash
cd foodcal

# Cập nhật application.properties với thông tin DB của bạn
# Chạy backend
./gradlew bootRun
```

Backend sẽ chạy tại: `http://localhost:8080`

### 4. Setup Frontend (Đang phát triển)

```bash
cd foodcal-frontend
npm install
npm start
```

Frontend sẽ chạy tại: `http://localhost:3000`

## 📖 Sử dụng

### Tài khoản mẫu

**Admin:**
```
Username: admin
Password: admin123
```

**User:**
```
Username: testuser
Password: user123
```

### Workflow người dùng

#### 1. Guest Flow
```
Vào trang chủ
  ↓
Tính BMI nhanh (nhập chiều cao, cân nặng)
  ↓
Xem kết quả: "Bạn thừa cân, nên ăn 1500 calo/ngày"
  ↓
Được gợi ý: "Đăng ký để nhận thực đơn và theo dõi"
```

#### 2. Member Registration Flow
```
Đăng ký tài khoản
  ↓
Nhập thông tin: Chiều cao, Cân nặng, Tuổi, Giới tính
  ↓
Hệ thống tự động tính:
  - BMI: 25.95 (Thừa cân)
  - TDEE: 2300 kcal
  - Target Calories: 1800 kcal (Giảm 500 calo/ngày)
  ↓
Thông tin được lưu vào Database
```

#### 3. Daily Tracking Flow
```
Sáng: Ăn 1 tô phở
  ↓
Vào app → Tìm "Phở bò" → Chọn "Breakfast" → Lưu
  ↓
Dashboard hiển thị:
  "Đã ăn 450 / 1800 Kcal"
  "Còn lại 1350 Kcal"
  Progress Bar: 25%
```

#### 4. Menu Recommendation Flow
```
User vào mục "Gợi ý thực đơn"
  ↓
Hệ thống check BMI của user (25.95)
  ↓
Load thực đơn phù hợp: "Thực đơn Giảm cân"
  ↓
Hiển thị chi tiết:
  - Ngày 1, Bữa sáng: Cơm trắng + Trứng + Táo
  - Ngày 1, Bữa trưa: Phở bò
  - Ngày 1, Bữa tối: Ức gà + Canh
```

#### 5. Shopping List Flow
```
User thích thực đơn tuần này
  ↓
Bấm "Tạo danh sách mua sắm"
  ↓
Hệ thống quét toàn bộ món trong 7 ngày
  ↓
Cộng dồn số lượng các món giống nhau:
  - Sáng ngày 1: 1 trứng
  - Tối ngày 1: 1 trứng
  - Sáng ngày 2: 2 trứng
  → Tổng: 4 quả trứng
  ↓
Xuất danh sách:
  - 5 quả trứng
  - 1 kg ức gà
  - 1 nải chuối
```

## 📚 API Documentation

Sau khi chạy backend, truy cập Swagger UI:
```
http://localhost:8080/swagger-ui.html
```

### API Endpoints

#### Guest APIs
```
GET  /api/guest/foods              # Lấy tất cả món ăn
GET  /api/guest/foods/search       # Tìm kiếm món ăn
GET  /api/guest/foods/{id}         # Chi tiết món ăn
POST /api/guest/calculator/bmi     # Tính BMI & TDEE
```

#### Auth APIs
```
POST /api/auth/register            # Đăng ký
POST /api/auth/login               # Đăng nhập
```

#### Member APIs
```
GET  /api/member/profile/{userId}           # Xem hồ sơ
PUT  /api/member/profile/{userId}           # Cập nhật hồ sơ
POST /api/member/daily-log                  # Ghi nhật ký
GET  /api/member/daily-log/user/{userId}    # Xem nhật ký
GET  /api/member/menu/recommend/{userId}    # Gợi ý thực đơn
GET  /api/member/menu/{id}/shopping-list    # Danh sách mua
```

#### Admin APIs
```
POST   /api/admin/foods        # Thêm món ăn
PUT    /api/admin/foods/{id}   # Cập nhật món ăn
DELETE /api/admin/foods/{id}   # Xóa món ăn
```

## 🖼️ Screenshots

*(Screenshots sẽ được cập nhật khi frontend hoàn thiện)*

## 🗺️ Roadmap

### ✅ Phase 1 - Backend (Hoàn thành)
- [x] Thiết kế database schema
- [x] Tạo Entity & Repository layers
- [x] Implement Service layer với business logic
- [x] Xây dựng REST API controllers
- [x] Cấu hình Swagger documentation
- [x] Tạo dữ liệu mẫu

### 🚧 Phase 2 - Frontend (Đang phát triển)
- [ ] Setup React project structure
- [ ] Tạo API service layer
- [ ] Xây dựng UI components
- [ ] Implement Guest pages
- [ ] Implement Member pages
- [ ] Implement Admin pages
- [ ] Responsive design

### 📝 Phase 3 - Advanced Features
- [ ] JWT Authentication
- [ ] Password encryption (BCrypt)
- [ ] File upload cho ảnh món ăn
- [ ] Charts & Analytics
- [ ] Export báo cáo PDF
- [ ] Email notifications
- [ ] Mobile app (React Native)

### 🔒 Phase 4 - Security & Performance
- [ ] Spring Security implementation
- [ ] Rate limiting
- [ ] Caching (Redis)
- [ ] Database optimization
- [ ] Load testing
- [ ] CI/CD pipeline

## 🤝 Đóng góp

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👥 Team

FoodCal Development Team

## 📧 Contact

Email: support@foodcal.com

Project Link: [https://github.com/yourusername/foodcal](https://github.com/yourusername/foodcal)

---

⭐️ Nếu dự án hữu ích, hãy cho chúng tôi một Star nhé!
