package com.foodcal.controller;

import com.foodcal.dto.*;
import com.foodcal.service.MenuService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminMenuController {

    @Autowired
    private MenuService menuService;

    @PostMapping("/menu-types")
    public ResponseEntity<ApiResponse<MenuTypeDTO>> createMenuType(@RequestBody CreateMenuTypeRequest request) {
        try {
            MenuTypeDTO menuType = menuService.createMenuType(request);
            return ResponseEntity.ok(ApiResponse.success(menuType, "Tạo loại thực đơn thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/menu-types/{id}")
    public ResponseEntity<ApiResponse<MenuTypeDTO>> updateMenuType(
            @PathVariable Long id,
            @RequestBody CreateMenuTypeRequest request) {
        try {
            MenuTypeDTO menuType = menuService.updateMenuType(id, request);
            return ResponseEntity.ok(ApiResponse.success(menuType, "Cập nhật loại thực đơn thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/menu-types/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMenuType(@PathVariable Long id) {
        try {
            menuService.deleteMenuType(id);
            return ResponseEntity.ok(ApiResponse.success(null, "Xóa loại thực đơn thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/menu-types/{menuTypeId}/details")
    public ResponseEntity<ApiResponse<List<AdminMenuDetailDTO>>> getMenuDetailsForAdmin(@PathVariable Long menuTypeId) {
        try {
            List<AdminMenuDetailDTO> details = menuService.getMenuDetailsForAdmin(menuTypeId);
            return ResponseEntity.ok(ApiResponse.success(details, "Lấy chi tiết thực đơn thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/menu-details")
    public ResponseEntity<ApiResponse<AdminMenuDetailDTO>> addMenuDetail(@RequestBody CreateMenuDetailRequest request) {
        try {
            AdminMenuDetailDTO menuDetail = menuService.addMenuDetail(request);
            return ResponseEntity.ok(ApiResponse.success(menuDetail, "Thêm chi tiết thực đơn thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/menu-details/{id}")
    public ResponseEntity<ApiResponse<AdminMenuDetailDTO>> updateMenuDetail(
            @PathVariable Long id,
            @RequestBody CreateMenuDetailRequest request) {
        try {
            AdminMenuDetailDTO menuDetail = menuService.updateMenuDetail(id, request);
            return ResponseEntity.ok(ApiResponse.success(menuDetail, "Cập nhật chi tiết thực đơn thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/menu-details/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteMenuDetail(@PathVariable Long id) {
        try {
            menuService.deleteMenuDetail(id);
            return ResponseEntity.ok(ApiResponse.success(null, "Xóa chi tiết thực đơn thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}