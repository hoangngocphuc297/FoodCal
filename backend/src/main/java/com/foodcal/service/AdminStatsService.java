package com.foodcal.service;

import com.foodcal.dto.AdminStatsResponse;
import com.foodcal.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AdminStatsService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FoodRepository foodRepository;

    @Autowired
    private MenuTypeRepository menuTypeRepository;

    @Autowired
    private DailyLogRepository dailyLogRepository;

    public AdminStatsResponse getAdminStats() {
        Long totalUsers = userRepository.count();
        Long totalFoods = foodRepository.count();
        Long totalMenuTypes = menuTypeRepository.count();
        Long totalDailyLogs = dailyLogRepository.count();

        return new AdminStatsResponse(totalUsers, totalFoods, totalMenuTypes, totalDailyLogs);
    }
}