# 🚀 HƯỚNG DẪN CHẠY NHANH - FoodCal

## ⚡ Quick Start (5 phút)

### Bước 1: Tạo Database

```sql
-- Mở MySQL và chạy:
CREATE DATABASE FoodCalDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Import dữ liệu mẫu
mysql -u root -p FoodCalDB < foodcal/src/main/resources/sample-data.sql
```

### Bước 2: Cấu hình Database

Mở file `foodcal/src/main/resources/application.properties` và cập nhật:

```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD_HERE
```

### Bước 3: Chạy Backend

```bash
cd foodcal
./gradlew bootRun
```

✅ Backend chạy tại: `http://localhost:8080`

### Bước 4: Kiểm tra API

Mở trình duyệt và truy cập:
```
http://localhost:8080/swagger-ui.html
```

### Bước 5: Test API đơn giản

**Test 1: Xem danh sách món ăn**
```bash
curl http://localhost:8080/api/guest/foods
```

**Test 2: Tính BMI**
```bash
curl -X POST http://localhost:8080/api/guest/calculator/bmi \
  -H "Content-Type: application/json" \
  -d '{
    "height": 170,
    "weight": 75,
    "age": 25,
    "gender": "Nam",
    "activityLevel": "Moderate"
  }'
```

**Test 3: Đăng nhập**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "user123"
  }'
```

## 📋 Tài khoản mẫu

**Admin:**
- Username: `admin`
- Password: `admin123`

**User:**
- Username: `testuser`
- Password: `user123`

## 🧪 Kiểm tra các chức năng chính

### 1. Guest - Tra cứu món ăn
```
GET http://localhost:8080/api/guest/foods
GET http://localhost:8080/api/guest/foods/search?keyword=phở
GET http://localhost:8080/api/guest/foods/1
```

### 2. Guest - Tính BMI
```
POST http://localhost:8080/api/guest/calculator/bmi
Body: {
  "height": 170,
  "weight": 75,
  "age": 25,
  "gender": "Nam",
  "activityLevel": "Moderate"
}
```

### 3. Member - Đăng nhập
```
POST http://localhost:8080/api/auth/login
Body: {
  "username": "testuser",
  "password": "user123"
}
Response: { "userId": 1, "username": "testuser", ... }
```

### 4. Member - Xem hồ sơ
```
GET http://localhost:8080/api/member/profile/1
```

### 5. Member - Ghi nhật ký ăn
```
POST http://localhost:8080/api/member/daily-log
Body: {
  "userId": 1,
  "foodId": 1,
  "logDate": "2026-01-24",
  "mealType": "Breakfast",
  "quantity": 1,
  "notes": "Ăn sáng"
}
```

### 6. Member - Xem tổng kết ngày
```
GET http://localhost:8080/api/member/daily-log/user/1/summary?date=2026-01-24
Response: {
  "targetCalories": 1800,
  "consumedCalories": 130,
  "remainingCalories": 1670,
  "percentageConsumed": 7.22
}
```

### 7. Member - Gợi ý thực đơn
```
GET http://localhost:8080/api/member/menu/recommend/1
Response: Thực đơn phù hợp với BMI
```

### 8. Member - Tạo danh sách mua
```
GET http://localhost:8080/api/member/menu/1/shopping-list
Response: {
  "menuTypeName": "Thực đơn Giảm cân",
  "items": [
    { "foodName": "Trứng gà luộc", "totalQuantity": 2, "unit": "quả" },
    { "foodName": "Ức gà luộc", "totalQuantity": 0.3, "unit": "gram" }
  ]
}
```

### 9. Admin - Thêm món ăn
```
POST http://localhost:8080/api/admin/foods
Body: {
  "name": "Bánh mì",
  "calories": 180,
  "protein": 6,
  "fat": 3,
  "carbohydrate": 32,
  "unit": "ổ",
  "category": "Bánh"
}
```

## 🎯 Workflow hoàn chỉnh (User Journey)

### Scenario: User muốn giảm cân

```
1. [Guest] Vào trang chủ, tính BMI
   → Kết quả: BMI 25.95 (Thừa cân), cần ăn 1800 kcal/ngày

2. [Guest] Đăng ký tài khoản
   POST /api/auth/register
   → Hệ thống tự lưu BMI và Target Calories

3. [Member] Sáng: Ăn 1 bát cơm trắng
   POST /api/member/daily-log
   foodId: 1 (Cơm trắng)
   → Trừ 130 kcal

4. [Member] Kiểm tra tiến độ
   GET /api/member/daily-log/user/1/summary?date=today
   → "Đã ăn 130/1800 kcal (7.2%)"

5. [Member] Xem thực đơn gợi ý
   GET /api/member/menu/recommend/1
   → Thực đơn Giảm cân (1500 kcal)

6. [Member] Tạo danh sách mua tuần này
   GET /api/member/menu/1/shopping-list
   → Xuất list: 5 trứng, 1kg gà, 1 nải chuối...

7. [Member] Xem lịch sử 7 ngày
   GET /api/member/daily-log/user/1/history?startDate=...&endDate=...
```

## 🐛 Xử lý lỗi thường gặp

### Lỗi: Connection refused
```
❌ Lỗi: Could not connect to database

✅ Giải quyết:
1. Kiểm tra MySQL đã chạy chưa
2. Kiểm tra username/password trong application.properties
3. Kiểm tra database FoodCalDB đã tạo chưa
```

### Lỗi: Port 8080 already in use
```
❌ Lỗi: Port 8080 is already in use

✅ Giải quyết:
1. Kill process đang dùng port 8080:
   lsof -i :8080
   kill -9 <PID>

2. Hoặc đổi port trong application.properties:
   server.port=8081
```

### Lỗi: Table doesn't exist
```
❌ Lỗi: Table 'FoodCalDB.tbl_user' doesn't exist

✅ Giải quyết:
1. Kiểm tra spring.jpa.hibernate.ddl-auto=update
2. Hoặc chạy lại app để Hibernate tự tạo bảng
3. Hoặc import sample-data.sql
```

## 📊 Dữ liệu mẫu có sẵn

Sau khi import `sample-data.sql`, database có:
- ✅ 14 món ăn (Cơm, Phở, Thịt, Trứng, Rau, Trái cây)
- ✅ 3 loại thực đơn (Giảm/Giữ/Tăng cân)
- ✅ 1 admin account
- ✅ 1 user account (có BMI và target calories)

## 🎉 Hoàn tất!

Bây giờ bạn có thể:
1. ✅ Sử dụng Swagger UI để test API
2. ✅ Dùng Postman/curl để gọi API
3. ✅ Bắt đầu phát triển Frontend
4. ✅ Tùy chỉnh và mở rộng tính năng

## 📞 Cần hỗ trợ?

- 📚 Xem README.md chi tiết
- 📖 Xem Swagger docs: http://localhost:8080/swagger-ui.html
- 💬 Liên hệ: support@foodcal.com
