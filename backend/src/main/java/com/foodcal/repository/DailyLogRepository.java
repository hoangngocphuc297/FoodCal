package com.foodcal.repository;

import com.foodcal.entity.DailyLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface DailyLogRepository extends JpaRepository<DailyLog, Long> {
    @Query("SELECT dl FROM DailyLog dl JOIN FETCH dl.food WHERE dl.user.userId = :userId AND dl.eatDate = :date")
    List<DailyLog> findByUserIdAndDate(@Param("userId") Long userId, @Param("date") LocalDate date);
    
    @Query("SELECT SUM(dl.totalCalories) FROM DailyLog dl WHERE dl.user.userId = :userId AND dl.eatDate = :date")
    Float sumCaloriesByUserIdAndDate(@Param("userId") Long userId, @Param("date") LocalDate date);
}
