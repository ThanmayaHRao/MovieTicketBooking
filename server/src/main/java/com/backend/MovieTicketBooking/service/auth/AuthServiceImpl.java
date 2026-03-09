package com.backend.MovieTicketBooking.service.auth;

import com.backend.MovieTicketBooking.dto.AuthResponseDto;
import com.backend.MovieTicketBooking.dto.LoginRequestDto;
import com.backend.MovieTicketBooking.dto.RegisterRequestDto;
import com.backend.MovieTicketBooking.entity.User;

import com.backend.MovieTicketBooking.enums.Roles;
import com.backend.MovieTicketBooking.repository.UserRepo;
import com.backend.MovieTicketBooking.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Override
    public String register(RegisterRequestDto request) {

        User user = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Roles.USER)
                .build();

        userRepo.save(user);

        return "User Registered Successfully";
    }

    @Override
    public AuthResponseDto login(LoginRequestDto request) {

        User user = userRepo.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        String token = jwtUtil.generateToken(user.getUsername());

        return new AuthResponseDto(token);
    }
}