package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BmiResponse {
    private Float bmi;
    private String status;
    private Float targetCalories;
}
