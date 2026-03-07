package com.foodcal.controller;

import com.foodcal.dto.ApiResponse;
import com.foodcal.dto.BmiRequest;
import com.foodcal.dto.BmiResponse;
import com.foodcal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/guest/calculator")
@CrossOrigin(origins = "*")
public class GuestCalculatorController {

    @Autowired
    private UserService userService;

    @PostMapping("/bmi")
    public ResponseEntity<ApiResponse<BmiResponse>> calculateBmi(@RequestBody BmiRequest request) {
        try {
            BmiResponse response = userService.calculateBmi(request);
            return ResponseEntity.ok(ApiResponse.success(response));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        }
    }
}
