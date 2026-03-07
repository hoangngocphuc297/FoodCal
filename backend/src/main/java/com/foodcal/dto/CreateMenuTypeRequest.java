package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateMenuTypeRequest {
    private String menuName;
    private Float bmiMin;
    private Float bmiMax;
    private String adviceText;
}