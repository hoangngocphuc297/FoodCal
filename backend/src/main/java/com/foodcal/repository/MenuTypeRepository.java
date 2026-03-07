package com.foodcal.repository;

import com.foodcal.entity.MenuType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MenuTypeRepository extends JpaRepository<MenuType, Long> {
    @Query("SELECT m FROM MenuType m WHERE m.bmiMin <= :bmi AND m.bmiMax >= :bmi")
    Optional<MenuType> findByBmiRange(@Param("bmi") Float bmi);
}
