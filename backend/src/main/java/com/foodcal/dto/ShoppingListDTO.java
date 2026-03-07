package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ShoppingListDTO {
    private Long menuTypeId;
    private String menuName;
    private List<ShoppingItem> items;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ShoppingItem {
        private Long foodId;
        private String foodName;
        private Float quantity;
        private String unit;
    }
}
