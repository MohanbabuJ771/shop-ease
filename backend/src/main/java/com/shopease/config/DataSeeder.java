package com.shopease.config;

import com.shopease.model.Product;
import com.shopease.model.User;
import com.shopease.repository.ProductRepository;
import com.shopease.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Override
    public void run(String... args) throws Exception {
        productRepository.save(new Product(
            "Wireless Headphones",
            79.99,
            50,
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
        ));
        
        productRepository.save(new Product(
            "Smart Watch",
            199.99,
            30,
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
        ));
        
        productRepository.save(new Product(
            "Laptop Stand",
            49.99,
            100,
            "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400"
        ));
        
        productRepository.save(new Product(
            "USB-C Hub",
            34.99,
            75,
            "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400"
        ));
        
        productRepository.save(new Product(
            "Mechanical Keyboard",
            129.99,
            40,
            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400"
        ));
        
        userRepository.save(new User("Guest User", "guest@shopease.com", "password123"));
        
        System.out.println("Sample data seeded successfully!");
    }
}
