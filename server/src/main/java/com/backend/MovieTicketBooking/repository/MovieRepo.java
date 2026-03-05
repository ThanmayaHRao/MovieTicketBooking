package com.backend.MovieTicketBooking.repository;

import com.backend.MovieTicketBooking.entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MovieRepo extends JpaRepository<Movie, Long> {
}
