package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MenuDetailDTO {
    private Long menuTypeId;
    private String menuName;
    private String adviceText;
    private List<MealItem> breakfast;
    private List<MealItem> lunch;
    private List<MealItem> dinner;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MealItem {
        private Long foodId;
        private String foodName;
        private String imageUrl;
        private Float quantity;
        private String unit;
        private Float calories;
    }
}
