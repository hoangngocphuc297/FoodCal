package com.foodcal.service;

import com.foodcal.dto.*;
import com.foodcal.entity.User;
import com.foodcal.repository.UserRepository;
import com.foodcal.util.BmiCalculator;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public LoginResponse register(RegisterRequest request) {
        // Kiểm tra username đã tồn tại
        if (userRepository.findByUsername(request.getUsername()).isPresent()) {
            throw new RuntimeException("Username đã tồn tại");
        }

        // Tính BMI từ chiều cao và cân nặng
        float bmi = BmiCalculator.calculateBmi(request.getHeight(), request.getWeight());

        // Tính calories mục tiêu dựa trên BMI
        float targetCalories = BmiCalculator.suggestCalories(bmi, request.getAge(), request.getGender());

        // Tạo user mới
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(request.getPassword());
        user.setFullName(request.getFullName());
        user.setHeight(request.getHeight());
        user.setWeight(request.getWeight());
        user.setAge(request.getAge());
        user.setGender(request.getGender());
        user.setBmi(bmi);
        user.setTargetCalories(targetCalories);
        user.setCreatedAt(LocalDateTime.now());

        user = userRepository.save(user);

        return new LoginResponse(
                user.getUserId(),
                user.getUsername(),
                user.getFullName(),
                "MEMBER");
    }

    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("Sai tên đăng nhập hoặc mật khẩu"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Sai tên đăng nhập hoặc mật khẩu");
        }

        return new LoginResponse(
                user.getUserId(),
                user.getUsername(),
                user.getFullName(),
                "MEMBER");
    }

    public User getUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));
    }

    public User updateUser(Long userId, RegisterRequest request) {
        User user = getUserById(userId);

        // Cập nhật thông tin
        user.setFullName(request.getFullName());
        user.setHeight(request.getHeight());
        user.setWeight(request.getWeight());
        user.setAge(request.getAge());
        user.setGender(request.getGender());

        // Tính lại BMI và calories
        float bmi = BmiCalculator.calculateBmi(request.getHeight(), request.getWeight());
        float targetCalories = BmiCalculator.suggestCalories(bmi, request.getAge(), request.getGender());

        user.setBmi(bmi);
        user.setTargetCalories(targetCalories);

        return userRepository.save(user);
    }

    public BmiResponse calculateBmi(BmiRequest request) {
        float bmi = BmiCalculator.calculateBmi(request.getHeight(), request.getWeight());
        String status = BmiCalculator.getBmiStatus(bmi);
        float suggestedCalories = BmiCalculator.suggestCalories(bmi, request.getAge(), request.getGender());

        return new BmiResponse(bmi, status, suggestedCalories);
    }
}
