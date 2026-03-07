package com.foodcal.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BmiRequest {
    private Float height;
    private Float weight;
    private Integer age;
    private String gender;
}
