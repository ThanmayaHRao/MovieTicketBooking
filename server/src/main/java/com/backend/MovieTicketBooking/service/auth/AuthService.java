package com.backend.MovieTicketBooking.service.auth;

import com.backend.MovieTicketBooking.dto.AuthResponseDto;
import com.backend.MovieTicketBooking.dto.LoginRequestDto;
import com.backend.MovieTicketBooking.dto.RegisterRequestDto;

public interface AuthService {

    String register(RegisterRequestDto request);

    AuthResponseDto login(LoginRequestDto request);

}