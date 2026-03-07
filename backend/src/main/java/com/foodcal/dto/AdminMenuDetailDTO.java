package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdminMenuDetailDTO {
    private Long detailId;
    private Long menuTypeId;
    private Long foodId;
    private String foodName;
    private String mealSession;
    private Float quantity;
    private String unit;
}