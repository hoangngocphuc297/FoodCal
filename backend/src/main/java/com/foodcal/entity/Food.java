package com.foodcal.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "tbl_food")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Food {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "food_id")
    private Long foodId;
    
    @Column(nullable = false, length = 255)
    private String name; // Tên món ăn
    
    @Column(name = "image_url", length = 500)
    private String imageUrl; // Đường dẫn ảnh
    
    @Column(length = 50)
    private String unit; // Đơn vị: "bát", "cái", "lạng", "gram", "ml"
    
    private Float calories; // Calo
    
    private Float protein; // Đạm (g)
    
    private Float fat; // Béo (g)
    
    private Float carbs; // Carb (g)
    
    @Column(columnDefinition = "TEXT")
    private String description; // Mô tả
}
