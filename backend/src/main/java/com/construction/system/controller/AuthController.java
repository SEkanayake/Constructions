package com.construction.system.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private com.construction.system.repository.UserRepository userRepository;

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        Map<String, String> response = new HashMap<>();

        java.util.Optional<com.construction.system.model.User> userOpt = userRepository.findByUsername(username);

        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            com.construction.system.model.User user = userOpt.get();
            response.put("token", "token-for-" + user.getUsername() + "-" + System.currentTimeMillis());
            response.put("role", user.getRole());
            response.put("message", "Login successful");
        } else {
            response.put("error", "Invalid credentials");
        }
        return response;
    }
}
