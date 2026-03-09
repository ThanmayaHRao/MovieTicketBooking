package com.backend.MovieTicketBooking.service.movie;

import com.backend.MovieTicketBooking.dto.MovieDto;

import java.util.List;

public interface MovieService {
    MovieDto addMovie(MovieDto movieDto);
    MovieDto updateMovie(Long id, MovieDto movieDto);

    List<MovieDto> getAllMovies();

    MovieDto getMovieById(Long id);

    void deleteMovie(Long id);
}
