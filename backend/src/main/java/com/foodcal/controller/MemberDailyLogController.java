package com.foodcal.controller;

import com.foodcal.dto.ApiResponse;
import com.foodcal.dto.DailySummaryDTO;
import com.foodcal.dto.LogFoodRequest;
import com.foodcal.service.DailyLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/member/daily-log")
@CrossOrigin(origins = "*")
public class MemberDailyLogController {

    @Autowired
    private DailyLogService dailyLogService;

    @PostMapping
    public ResponseEntity<ApiResponse<Void>> logFood(@RequestBody LogFoodRequest request) {
        try {
            dailyLogService.logFood(request);
            return ResponseEntity.ok(ApiResponse.success(null, "Ghi nhật ký thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<DailySummaryDTO>> getDailySummary(
            @RequestParam Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        try {
            DailySummaryDTO summary = dailyLogService.getDailySummary(userId, date);
            return ResponseEntity.ok(ApiResponse.success(summary));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }

    @DeleteMapping("/{logId}")
    public ResponseEntity<ApiResponse<Void>> deleteLog(@PathVariable Long logId) {
        try {
            dailyLogService.deleteLog(logId);
            return ResponseEntity.ok(ApiResponse.success(null, "Xóa nhật ký thành công"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}
