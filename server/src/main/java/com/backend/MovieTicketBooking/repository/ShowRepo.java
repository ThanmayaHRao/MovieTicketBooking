package com.backend.MovieTicketBooking.repository;

import com.backend.MovieTicketBooking.entity.Show;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ShowRepo extends JpaRepository<Show, Long> {
}
