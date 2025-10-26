package com.shopease.service;

import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@Service
public class PaymentService {
    
    private Random random = new Random();
    
    public Map<String, Object> processPayment(Double amount) {
        Map<String, Object> response = new HashMap<>();
        
        boolean success = random.nextInt(10) < 8;
        
        if (success) {
            response.put("success", true);
            response.put("message", "Payment processed successfully!");
            response.put("transactionId", "TXN" + System.currentTimeMillis());
        } else {
            response.put("success", false);
            response.put("message", "Payment failed. Please try again.");
            response.put("transactionId", null);
        }
        
        response.put("amount", amount);
        return response;
    }
}
