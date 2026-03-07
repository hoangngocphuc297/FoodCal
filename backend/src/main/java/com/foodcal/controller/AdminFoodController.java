package com.foodcal.controller;

import com.foodcal.dto.ApiResponse;
import com.foodcal.dto.CreateFoodRequest;
import com.foodcal.dto.FoodDTO;
import com.foodcal.service.FoodService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/foods")
@CrossOrigin(origins = "*")
public class AdminFoodController {

    @Autowired
    private FoodService foodService;

    @PostMapping
    public ResponseEntity<ApiResponse<FoodDTO>> createFood(@RequestBody CreateFoodRequest request) {
        try {
            FoodDTO food = foodService.createFood(request);
            return ResponseEntity.ok(ApiResponse.success(food, "Tạo thực phẩm thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/{foodId}")
    public ResponseEntity<ApiResponse<FoodDTO>> updateFood(
            @PathVariable Long foodId,
            @RequestBody CreateFoodRequest request) {
        try {
            FoodDTO food = foodService.updateFood(foodId, request);
            return ResponseEntity.ok(ApiResponse.success(food, "Cập nhật thực phẩm thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{foodId}")
    public ResponseEntity<ApiResponse<Void>> deleteFood(@PathVariable Long foodId) {
        try {
            foodService.deleteFood(foodId);
            return ResponseEntity.ok(ApiResponse.success(null, "Xóa thực phẩm thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}
