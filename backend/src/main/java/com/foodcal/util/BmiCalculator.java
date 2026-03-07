package com.foodcal.util;

public class BmiCalculator {

    /**
     * Tính BMI từ chiều cao và cân nặng
     * 
     * @param height chiều cao (cm)
     * @param weight cân nặng (kg)
     * @return BMI
     */
    public static float calculateBmi(float height, float weight) {
        if (height <= 0 || weight <= 0) {
            throw new IllegalArgumentException("Chiều cao và cân nặng phải lớn hơn 0");
        }
        // Chuyển chiều cao từ cm sang m
        float heightInMeters = height / 100;
        return weight / (heightInMeters * heightInMeters);
    }

    /**
     * Lấy trạng thái BMI (Thiếu cân, Bình thường, Thừa cân, Béo phì)
     * 
     * @param bmi chỉ số BMI
     * @return trạng thái
     */
    public static String getBmiStatus(float bmi) {
        if (bmi < 18.5) {
            return "Thiếu cân";
        } else if (bmi < 25) {
            return "Bình thường";
        } else if (bmi < 30) {
            return "Thừa cân";
        } else {
            return "Béo phì";
        }
    }

    /**
     * Đề xuất lượng calories cần thiết hàng ngày
     * 
     * @param bmi    chỉ số BMI
     * @param age    tuổi
     * @param gender giới tính ("Nam" hoặc "Nữ")
     * @return calories gợi ý
     */
    public static float suggestCalories(float bmi, int age, String gender) {
        // BMR (Basal Metabolic Rate) cơ bản theo giới tính và tuổi
        float baseBmr;
        if ("Nam".equalsIgnoreCase(gender)) {
            baseBmr = 1800 - (age * 5); // Giảm dần theo tuổi
        } else {
            baseBmr = 1500 - (age * 4);
        }

        // Điều chỉnh theo BMI
        if (bmi < 18.5) {
            // Thiếu cân: cần tăng calories
            return baseBmr + 500;
        } else if (bmi < 25) {
            // Bình thường: giữ nguyên
            return baseBmr;
        } else if (bmi < 30) {
            // Thừa cân: giảm nhẹ
            return baseBmr - 300;
        } else {
            // Béo phì: giảm nhiều hơn
            return baseBmr - 500;
        }
    }
}
