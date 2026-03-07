package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FoodDTO {
    private Long foodId;
    private String name;
    private String imageUrl;
    private String unit;
    private Float calories;
    private Float protein;
    private Float fat;
    private Float carbs;
    private String description;
}
