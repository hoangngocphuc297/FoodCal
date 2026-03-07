package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MenuTypeDTO {
    private Long menuTypeId;
    private String menuName;
    private Float bmiMin;
    private Float bmiMax;
    private String adviceText;
}
