package com.backend.MovieTicketBooking.service.movie;

import com.backend.MovieTicketBooking.dto.MovieDto;
import com.backend.MovieTicketBooking.entity.Movie;
import com.backend.MovieTicketBooking.repository.MovieRepo;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MovieServiceImpl implements MovieService {

    private final MovieRepo movieRepo;
    private final ModelMapper modelMapper;

    @Override
    public MovieDto addMovie(MovieDto movieDto) {

        Movie movie = modelMapper.map(movieDto, Movie.class);
        Movie savedMovie = movieRepo.save(movie);

        return modelMapper.map(savedMovie, MovieDto.class);
    }

    @Override
    public List<MovieDto> getAllMovies() {

        return movieRepo.findAll()
                .stream()
                .map(movie -> modelMapper.map(movie, MovieDto.class))
                .toList();
    }

    @Override
    public MovieDto getMovieById(Long id) {

        Movie movie = movieRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        return modelMapper.map(movie, MovieDto.class);
    }

    @Override
    public void deleteMovie(Long id) {

        movieRepo.deleteById(id);
    }
}