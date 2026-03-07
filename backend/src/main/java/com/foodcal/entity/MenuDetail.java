package com.foodcal.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "tbl_menu_detail")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MenuDetail {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "detail_id")
    private Long detailId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "menu_type_id", nullable = false)
    private MenuType menuType;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "food_id", nullable = false)
    private Food food;
    
    @Column(name = "meal_session", length = 50)
    private String mealSession; // "Sáng", "Trưa", "Tối"
    
    private Float quantity; // Số lượng gợi ý
}
