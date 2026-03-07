package com.foodcal.controller;

import com.foodcal.dto.ApiResponse;
import com.foodcal.dto.LoginRequest;
import com.foodcal.dto.LoginResponse;
import com.foodcal.dto.RegisterRequest;
import com.foodcal.entity.Admin;
import com.foodcal.repository.AdminRepository;
import com.foodcal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private AdminRepository adminRepository;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<LoginResponse>> register(@RequestBody RegisterRequest request) {
        try {
            LoginResponse response = userService.register(request);
            return ResponseEntity.ok(ApiResponse.success(response, "Đăng ký thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error(e.getMessage()));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@RequestBody LoginRequest request) {
        try {
            // Kiểm tra admin trước
            Optional<Admin> adminOpt = adminRepository.findByUsername(request.getUsername());
            if (adminOpt.isPresent()) {
                Admin admin = adminOpt.get();
                if (admin.getPassword().equals(request.getPassword())) {
                    LoginResponse response = new LoginResponse(
                        admin.getAdminId(),
                        admin.getUsername(),
                        admin.getFullName(),
                        "ADMIN"
                    );
                    return ResponseEntity.ok(ApiResponse.success(response, "Đăng nhập thành công"));
                } else {
                    return ResponseEntity.badRequest()
                        .body(ApiResponse.error("Sai tên đăng nhập hoặc mật khẩu"));
                }
            }
            
            // Nếu không phải admin, kiểm tra user
            LoginResponse response = userService.login(request);
            return ResponseEntity.ok(ApiResponse.success(response, "Đăng nhập thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error(e.getMessage()));
        }
    }
}
