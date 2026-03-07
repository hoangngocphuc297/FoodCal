package com.foodcal.controller;

import com.foodcal.dto.ApiResponse;
import com.foodcal.dto.MenuDetailDTO;
import com.foodcal.dto.MenuTypeDTO;
import com.foodcal.dto.ShoppingListDTO;
import com.foodcal.service.MenuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/member/menu")
@CrossOrigin(origins = "*")
public class MemberMenuController {

    @Autowired
    private MenuService menuService;

    @GetMapping("/types")
    public ResponseEntity<ApiResponse<List<MenuTypeDTO>>> getAllMenuTypes() {
        try {
            List<MenuTypeDTO> menuTypes = menuService.getAllMenuTypes();
            return ResponseEntity.ok(ApiResponse.success(menuTypes));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/recommended")
    public ResponseEntity<ApiResponse<MenuTypeDTO>> getRecommendedMenu(@RequestParam Long userId) {
        try {
            MenuTypeDTO menuType = menuService.getRecommendedMenu(userId);
            return ResponseEntity.ok(ApiResponse.success(menuType));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/{menuTypeId}/details")
    public ResponseEntity<ApiResponse<MenuDetailDTO>> getMenuDetails(@PathVariable Long menuTypeId) {
        try {
            MenuDetailDTO details = menuService.getMenuDetails(menuTypeId);
            return ResponseEntity.ok(ApiResponse.success(details));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/{menuTypeId}/shopping-list")
    public ResponseEntity<ApiResponse<ShoppingListDTO>> generateShoppingList(@PathVariable Long menuTypeId) {
        try {
            ShoppingListDTO shoppingList = menuService.generateShoppingList(menuTypeId);
            return ResponseEntity.ok(ApiResponse.success(shoppingList));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}
