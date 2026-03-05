package com.backend.MovieTicketBooking.repository;

import com.backend.MovieTicketBooking.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingRepo extends JpaRepository<Booking, Long> {
}
