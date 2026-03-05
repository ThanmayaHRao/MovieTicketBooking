package com.backend.MovieTicketBooking.service.booking;

import com.backend.MovieTicketBooking.dto.BookingRequestDto;
import com.backend.MovieTicketBooking.dto.BookingResponseDto;

import java.util.List;

public interface BookingService  {
    BookingResponseDto bookTicket(BookingRequestDto request);

    List<BookingResponseDto> getAllBookings();
}
