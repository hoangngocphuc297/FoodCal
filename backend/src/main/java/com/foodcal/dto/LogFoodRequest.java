package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class LogFoodRequest {
    private Long userId;
    private Long foodId;
    private String mealSession;
    private Float quantity;
    private LocalDate eatDate;
}
