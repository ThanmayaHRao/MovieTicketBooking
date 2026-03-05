package com.backend.MovieTicketBooking.repository;

import com.backend.MovieTicketBooking.entity.Theatre;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TheatreRepo extends JpaRepository<Theatre,Long> {
}
