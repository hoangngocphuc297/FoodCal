package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DailySummaryDTO {
    private LocalDate date;
    private Float targetCalories;
    private Float totalCalories;
    private Float totalProtein;
    private Float totalFat;
    private Float totalCarbs;
    private List<LogDTO> logs;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LogDTO {
        private Long logId;
        private String foodName;
        private String mealSession;
        private Float quantity;
        private String unit;
        private Float totalCalories;
    }
}
