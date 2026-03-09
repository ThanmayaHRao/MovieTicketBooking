package com.backend.MovieTicketBooking.controller;

import com.backend.MovieTicketBooking.entity.User;

import com.backend.MovieTicketBooking.enums.Roles;
import com.backend.MovieTicketBooking.repository.UserRepo;
import com.backend.MovieTicketBooking.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepo userRepo;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    // USER REGISTER
    @PostMapping("/register")
    public String register(@RequestBody User request) {

        if(userRepo.findByUsername(request.getUsername()).isPresent()){
            throw new RuntimeException("Username already exists");
        }

        User user = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Roles.USER)
                .build();

        userRepo.save(user);

        return "User Registered";
    }


    @PostMapping("/login")
    public Map<String, String> login(@RequestBody User request) {

        User user = userRepo.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        String token = jwtUtil.generateToken(user.getUsername());

        return Map.of("token", token);
    }
}