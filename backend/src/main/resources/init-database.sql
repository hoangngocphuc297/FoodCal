-- =============================================
-- FoodCal Database - Chuẩn hóa Schema & Sample Data
-- =============================================

-- 1. XÓA DATABASE CŨ VÀ TẠO MỚI (nếu cần)
DROP DATABASE IF EXISTS FoodCalDB;
CREATE DATABASE FoodCalDB CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE FoodCalDB;

-- =============================================
-- 2. TẠO CÁC BẢNG (TABLES)
-- =============================================

-- Bảng 1: Admin (Quản trị viên)
CREATE TABLE tbl_admin (
    admin_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Bảng 2: User (Người dùng thành viên)
CREATE TABLE tbl_user (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    height FLOAT,          -- cm
    weight FLOAT,          -- kg
    age INT,
    gender VARCHAR(10),    -- Nam/Nu
    bmi FLOAT,             -- Lưu kết quả BMI
    target_calories FLOAT, -- Mục tiêu calo (VD: 2000)
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Bảng 3: Food (Kho món ăn)
CREATE TABLE tbl_food (
    food_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    image_url VARCHAR(500),
    unit VARCHAR(50),      -- Đơn vị: bát, quả, lạng
    calories FLOAT DEFAULT 0,
    protein FLOAT DEFAULT 0,
    fat FLOAT DEFAULT 0,
    carbs FLOAT DEFAULT 0,
    description TEXT
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Bảng 4: MenuType (Loại thực đơn mẫu theo BMI)
CREATE TABLE tbl_menu_type (
    menu_type_id INT PRIMARY KEY AUTO_INCREMENT,
    menu_name VARCHAR(100), -- VD: Giảm cân
    bmi_min FLOAT,
    bmi_max FLOAT,
    advice_text TEXT
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Bảng 5: MenuDetail (Chi tiết thực đơn - Dùng để tính Shopping List)
CREATE TABLE tbl_menu_detail (
    detail_id INT PRIMARY KEY AUTO_INCREMENT,
    menu_type_id INT,
    food_id INT,
    meal_session VARCHAR(50), -- Sáng/Trưa/Tối
    quantity FLOAT,           -- Số lượng gợi ý
    FOREIGN KEY (menu_type_id) REFERENCES tbl_menu_type(menu_type_id),
    FOREIGN KEY (food_id) REFERENCES tbl_food(food_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Bảng 6: DailyLog (Nhật ký ăn uống hàng ngày của User)
CREATE TABLE tbl_daily_log (
    log_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    food_id INT,
    meal_session VARCHAR(50),
    quantity FLOAT,       -- Số lượng thực tế đã ăn
    total_calories FLOAT, -- Lưu luôn tổng calo của record này cho dễ query
    eat_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES tbl_user(user_id),
    FOREIGN KEY (food_id) REFERENCES tbl_food(food_id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- =============================================
-- 3. THÊM DỮ LIỆU MẪU
-- =============================================

-- 3.1. Admin Account
INSERT INTO tbl_admin (username, password, full_name) VALUES
('admin', 'admin123', 'Quản trị viên');

-- 3.2. Sample Users
INSERT INTO tbl_user (username, password, full_name, height, weight, age, gender, bmi, target_calories) VALUES
('testuser', 'user123', 'Nguyễn Văn A', 170, 75, 25, 'Nam', 25.95, 1800),
('user2', 'pass123', 'Trần Thị B', 160, 50, 22, 'Nu', 19.53, 1600);

-- 3.3. Food Database (Kho món ăn)
INSERT INTO tbl_food (name, image_url, unit, calories, protein, fat, carbs, description) VALUES
-- Món cơm
('Cơm trắng', NULL, 'bát', 130, 2.7, 0.3, 28.0, 'Cơm trắng nấu chín'),
('Cơm chiên dương châu', NULL, 'đĩa', 250, 8.0, 10.0, 32.0, 'Cơm chiên trứng, thịt, rau'),

-- Món phở
('Phở bò', NULL, 'tô', 450, 25.0, 12.0, 60.0, 'Phở bò tái chín'),
('Phở gà', NULL, 'tô', 380, 22.0, 8.0, 55.0, 'Phở gà thịt đùi'),

-- Thịt
('Ức gà luộc', NULL, 'gram', 1.65, 0.31, 0.036, 0, 'Ức gà không da luộc chín (100g = 165 calo)'),
('Thịt lợn nạc', NULL, 'gram', 1.43, 0.20, 0.06, 0, 'Thịt lợn nạc không mỡ (100g = 143 calo)'),

-- Trứng
('Trứng gà luộc', NULL, 'quả', 78, 6.3, 5.3, 0.6, 'Trứng gà luộc chín'),
('Trứng chiên', NULL, 'quả', 90, 6.3, 7.0, 0.4, 'Trứng gà chiên dầu'),

-- Rau củ
('Rau muống xào', NULL, 'đĩa', 45, 2.6, 1.5, 5.4, 'Rau muống xào tỏi'),
('Canh cải xanh', NULL, 'bát', 25, 2.0, 0.3, 4.0, 'Canh cải xanh nấu nước'),

-- Trái cây
('Táo', NULL, 'quả', 52, 0.3, 0.2, 14.0, 'Táo tươi'),
('Chuối', NULL, 'quả', 89, 1.1, 0.3, 23.0, 'Chuối chín'),

-- Đồ uống
('Sữa tươi không đường', NULL, 'ly', 42, 3.4, 1.0, 5.0, 'Sữa bò tươi (200ml)'),
('Nước cam ép', NULL, 'ly', 45, 0.7, 0.1, 10.4, 'Nước cam tươi ép (200ml)');

-- 3.4. Menu Types (Thực đơn theo BMI)
INSERT INTO tbl_menu_type (menu_name, bmi_min, bmi_max, advice_text) VALUES
('Thực đơn Giảm cân', 23.0, 40.0, 'Dành cho người thừa cân, béo phì. Giảm 500 calo/ngày để giảm 0.5kg/tuần'),
('Thực đơn Giữ cân', 18.5, 22.9, 'Dành cho người có BMI bình thường. Duy trì lối sống lành mạnh'),
('Thực đơn Tăng cân', 0, 18.4, 'Dành cho người gầy, thiếu cân. Tăng 500 calo/ngày để tăng 0.5kg/tuần');

-- 3.5. Menu Details (Chi tiết thực đơn Giảm cân)
-- Thực đơn 1: Giảm cân (menu_type_id = 1)
INSERT INTO tbl_menu_detail (menu_type_id, food_id, meal_session, quantity) VALUES
-- Ngày 1
(1, 1, 'Sáng', 1),    -- 1 bát cơm trắng
(1, 7, 'Sáng', 1),    -- 1 trứng luộc
(1, 11, 'Sáng', 1),   -- 1 táo

(1, 3, 'Trưa', 1),    -- 1 tô phở bò
(1, 9, 'Trưa', 1),    -- 1 đĩa rau muống

(1, 5, 'Tối', 100),   -- 100g ức gà
(1, 10, 'Tối', 1);    -- 1 bát canh

-- Thực đơn 2: Giữ cân (menu_type_id = 2)
INSERT INTO tbl_menu_detail (menu_type_id, food_id, meal_session, quantity) VALUES
(2, 2, 'Sáng', 1),    -- Cơm chiên
(2, 13, 'Sáng', 1),   -- Sữa tươi

(2, 3, 'Trưa', 1),    -- Phở bò
(2, 11, 'Trưa', 1),   -- Táo

(2, 1, 'Tối', 1),     -- Cơm trắng
(2, 5, 'Tối', 150),   -- 150g ức gà
(2, 9, 'Tối', 1);     -- Rau muống

-- Thực đơn 3: Tăng cân (menu_type_id = 3)
INSERT INTO tbl_menu_detail (menu_type_id, food_id, meal_session, quantity) VALUES
(3, 2, 'Sáng', 1),    -- Cơm chiên
(3, 7, 'Sáng', 2),    -- 2 trứng luộc
(3, 13, 'Sáng', 1),   -- Sữa

(3, 3, 'Trưa', 1),    -- Phở bò
(3, 12, 'Trưa', 2),   -- 2 chuối

(3, 1, 'Tối', 2),     -- 2 bát cơm
(3, 6, 'Tối', 200),   -- 200g thịt lợn
(3, 9, 'Tối', 1);     -- Rau muống

-- 3.6. Sample Daily Logs (Nhật ký ăn uống mẫu)
INSERT INTO tbl_daily_log (user_id, food_id, meal_session, quantity, total_calories, eat_date) VALUES
-- User 1 (testuser) - Hôm nay
(1, 1, 'Sáng', 1, 130, CURDATE()),
(1, 7, 'Sáng', 1, 78, CURDATE()),
(1, 3, 'Trưa', 1, 450, CURDATE());

-- =============================================
-- 4. KIỂM TRA DỮ LIỆU
-- =============================================
SELECT 'Database created successfully!' AS Status;

-- Kiểm tra số lượng records
SELECT 
    (SELECT COUNT(*) FROM tbl_admin) AS Admins,
    (SELECT COUNT(*) FROM tbl_user) AS Users,
    (SELECT COUNT(*) FROM tbl_food) AS Foods,
    (SELECT COUNT(*) FROM tbl_menu_type) AS MenuTypes,
    (SELECT COUNT(*) FROM tbl_menu_detail) AS MenuDetails,
    (SELECT COUNT(*) FROM tbl_daily_log) AS DailyLogs;

-- Xem thử thực đơn giảm cân
SELECT 
    mt.menu_name,
    f.name AS food_name,
    md.meal_session,
    md.quantity,
    f.unit,
    (f.calories * md.quantity) AS total_calories
FROM tbl_menu_detail md
JOIN tbl_menu_type mt ON md.menu_type_id = mt.menu_type_id
JOIN tbl_food f ON md.food_id = f.food_id
WHERE mt.menu_type_id = 1
ORDER BY 
    FIELD(md.meal_session, 'Sáng', 'Trưa', 'Tối');

-- =============================================
-- 5. HOÀN TẤT
-- =============================================
