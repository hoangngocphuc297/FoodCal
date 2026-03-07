package com.foodcal.service;

import com.foodcal.dto.CreateFoodRequest;
import com.foodcal.dto.FoodDTO;
import com.foodcal.entity.Food;
import com.foodcal.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FoodService {

    @Autowired
    private FoodRepository foodRepository;

    public List<FoodDTO> getAllFoods() {
        return foodRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<FoodDTO> searchFoods(String keyword) {
        return foodRepository.searchByNameOrDescription(keyword).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public FoodDTO getFoodById(Long foodId) {
        Food food = foodRepository.findById(foodId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thực phẩm"));
        return convertToDTO(food);
    }

    public FoodDTO createFood(CreateFoodRequest request) {
        Food food = new Food();
        food.setName(request.getName());
        food.setImageUrl(request.getImageUrl());
        food.setUnit(request.getUnit());
        food.setCalories(request.getCalories());
        food.setProtein(request.getProtein());
        food.setFat(request.getFat());
        food.setCarbs(request.getCarbs());
        food.setDescription(request.getDescription());

        food = foodRepository.save(food);
        return convertToDTO(food);
    }

    public FoodDTO updateFood(Long foodId, CreateFoodRequest request) {
        Food food = foodRepository.findById(foodId)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy thực phẩm"));

        food.setName(request.getName());
        food.setImageUrl(request.getImageUrl());
        food.setUnit(request.getUnit());
        food.setCalories(request.getCalories());
        food.setProtein(request.getProtein());
        food.setFat(request.getFat());
        food.setCarbs(request.getCarbs());
        food.setDescription(request.getDescription());

        food = foodRepository.save(food);
        return convertToDTO(food);
    }

    public void deleteFood(Long foodId) {
        if (!foodRepository.existsById(foodId)) {
            throw new RuntimeException("Không tìm thấy thực phẩm");
        }
        foodRepository.deleteById(foodId);
    }

    private FoodDTO convertToDTO(Food food) {
        FoodDTO dto = new FoodDTO();
        dto.setFoodId(food.getFoodId());
        dto.setName(food.getName());
        dto.setImageUrl(food.getImageUrl());
        dto.setUnit(food.getUnit());
        dto.setCalories(food.getCalories());
        dto.setProtein(food.getProtein());
        dto.setFat(food.getFat());
        dto.setCarbs(food.getCarbs());
        dto.setDescription(food.getDescription());
        return dto;
    }
}
