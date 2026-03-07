package com.foodcal.controller;

import com.foodcal.dto.ApiResponse;
import com.foodcal.dto.FoodDTO;
import com.foodcal.service.FoodService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/guest/foods")
@CrossOrigin(origins = "*")
public class GuestFoodController {

    @Autowired
    private FoodService foodService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<FoodDTO>>> getAllFoods() {
        try {
            List<FoodDTO> foods = foodService.getAllFoods();
            return ResponseEntity.ok(ApiResponse.success(foods));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<FoodDTO>>> searchFoods(@RequestParam String keyword) {
        try {
            List<FoodDTO> foods = foodService.searchFoods(keyword);
            return ResponseEntity.ok(ApiResponse.success(foods));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/{foodId}")
    public ResponseEntity<ApiResponse<FoodDTO>> getFoodById(@PathVariable Long foodId) {
        try {
            FoodDTO food = foodService.getFoodById(foodId);
            return ResponseEntity.ok(ApiResponse.success(food));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}
