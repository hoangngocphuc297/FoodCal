package com.foodcal.service;

import com.foodcal.dto.DailySummaryDTO;
import com.foodcal.dto.LogFoodRequest;
import com.foodcal.entity.DailyLog;
import com.foodcal.entity.Food;
import com.foodcal.entity.User;
import com.foodcal.repository.DailyLogRepository;
import com.foodcal.repository.FoodRepository;
import com.foodcal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DailyLogService {

    @Autowired
    private DailyLogRepository dailyLogRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FoodRepository foodRepository;

    public void logFood(LogFoodRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        Food food = foodRepository.findById(request.getFoodId())
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thực phẩm"));

        // Tính tổng calories dựa trên số lượng
        float totalCalories = food.getCalories() * request.getQuantity();

        DailyLog log = new DailyLog();
        log.setUser(user);
        log.setFood(food);
        log.setMealSession(request.getMealSession());
        log.setQuantity(request.getQuantity());
        log.setTotalCalories(totalCalories);
        log.setEatDate(request.getEatDate());
        log.setCreatedAt(LocalDateTime.now());

        dailyLogRepository.save(log);
    }

    public DailySummaryDTO getDailySummary(Long userId, LocalDate date) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy người dùng"));

        List<DailyLog> logs = dailyLogRepository.findByUserIdAndDate(userId, date);

        // Tính tổng calories
        float totalCalories = logs.stream()
                .map(DailyLog::getTotalCalories)
                .reduce(0f, Float::sum);

        // Tính tổng protein, fat, carbs
        float totalProtein = 0f;
        float totalFat = 0f;
        float totalCarbs = 0f;

        for (DailyLog log : logs) {
            totalProtein += log.getFood().getProtein() * log.getQuantity();
            totalFat += log.getFood().getFat() * log.getQuantity();
            totalCarbs += log.getFood().getCarbs() * log.getQuantity();
        }

        // Convert logs to DTOs
        List<DailySummaryDTO.LogDTO> logDTOs = logs.stream()
                .map(log -> {
                    DailySummaryDTO.LogDTO dto = new DailySummaryDTO.LogDTO();
                    dto.setLogId(log.getLogId());
                    dto.setFoodName(log.getFood().getName());
                    dto.setMealSession(log.getMealSession());
                    dto.setQuantity(log.getQuantity());
                    dto.setUnit(log.getFood().getUnit());
                    dto.setTotalCalories(log.getTotalCalories());
                    return dto;
                })
                .collect(Collectors.toList());

        DailySummaryDTO summary = new DailySummaryDTO();
        summary.setDate(date);
        summary.setTargetCalories(user.getTargetCalories());
        summary.setTotalCalories(totalCalories);
        summary.setTotalProtein(totalProtein);
        summary.setTotalFat(totalFat);
        summary.setTotalCarbs(totalCarbs);
        summary.setLogs(logDTOs);

        return summary;
    }

    public void deleteLog(Long logId) {
        if (!dailyLogRepository.existsById(logId)) {
            throw new RuntimeException("Không tìm thấy nhật ký");
        }
        dailyLogRepository.deleteById(logId);
    }
}
