package com.foodcal.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "tbl_daily_log")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DailyLog {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "log_id")
    private Long logId;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "food_id", nullable = false)
    private Food food;
    
    @Column(name = "meal_session", length = 50)
    private String mealSession; // "Sáng", "Trưa", "Tối"
    
    private Float quantity; // Số lượng thực tế đã ăn
    
    @Column(name = "total_calories")
    private Float totalCalories; // Tổng calo của lần ăn này
    
    @Column(name = "eat_date")
    private LocalDate eatDate; // Ngày ghi nhận
    
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
