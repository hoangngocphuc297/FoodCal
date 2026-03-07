package com.foodcal.controller;

import com.foodcal.dto.ApiResponse;
import com.foodcal.dto.AdminStatsResponse;
import com.foodcal.service.AdminStatsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminStatsController {

    @Autowired
    private AdminStatsService adminStatsService;

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<AdminStatsResponse>> getStats() {
        try {
            AdminStatsResponse stats = adminStatsService.getAdminStats();
            return ResponseEntity.ok(ApiResponse.success(stats, "Lấy thống kê thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}