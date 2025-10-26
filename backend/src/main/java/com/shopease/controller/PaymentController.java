package com.shopease.controller;

import com.shopease.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@CrossOrigin("*")
public class PaymentController {
    
    @Autowired
    private PaymentService paymentService;
    
    @PostMapping("/process")
    public Map<String, Object> processPayment(@RequestBody Map<String, Double> request) {
        Double amount = request.get("amount");
        return paymentService.processPayment(amount);
    }
}
