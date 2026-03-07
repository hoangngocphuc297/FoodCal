package com.foodcal.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "tbl_menu_type")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MenuType {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "menu_type_id")
    private Long menuTypeId;
    
    @Column(name = "menu_name", length = 100)
    private String menuName; // "Thực đơn Giảm cân", "Thực đơn Tăng cân"
    
    @Column(name = "bmi_min")
    private Float bmiMin; // BMI tối thiểu
    
    @Column(name = "bmi_max")
    private Float bmiMax; // BMI tối đa
    
    @Column(name = "advice_text", columnDefinition = "TEXT")
    private String adviceText; // Lời khuyên
}
