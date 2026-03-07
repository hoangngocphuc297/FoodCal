package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateMenuDetailRequest {
    private Long menuTypeId;
    private Long foodId;
    private String mealSession;
    private Float quantity;
}