package com.backend.MovieTicketBooking.controller;

import com.backend.MovieTicketBooking.dto.BookingRequestDto;
import com.backend.MovieTicketBooking.dto.BookingResponseDto;
import com.backend.MovieTicketBooking.service.booking.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    public BookingResponseDto bookTicket(@RequestBody BookingRequestDto request) {
        return bookingService.bookTicket(request);
    }

    @GetMapping
    public List<BookingResponseDto> getAllBookings() {
        return bookingService.getAllBookings();
    }
}