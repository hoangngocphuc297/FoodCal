package com.foodcal.controller;

import com.foodcal.dto.ApiResponse;
import com.foodcal.dto.RegisterRequest;
import com.foodcal.entity.User;
import com.foodcal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/member/profile")
@CrossOrigin(origins = "*")
public class MemberProfileController {

    @Autowired
    private UserService userService;

    @GetMapping("/{userId}")
    public ResponseEntity<ApiResponse<User>> getProfile(@PathVariable Long userId) {
        try {
            User user = userService.getUserById(userId);
            return ResponseEntity.ok(ApiResponse.success(user));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PutMapping("/{userId}")
    public ResponseEntity<ApiResponse<User>> updateProfile(
            @PathVariable Long userId,
            @RequestBody RegisterRequest request) {
        try {
            User user = userService.updateUser(userId, request);
            return ResponseEntity.ok(ApiResponse.success(user, "Cập nhật thông tin thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}
