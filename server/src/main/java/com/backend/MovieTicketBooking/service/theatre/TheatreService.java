package com.backend.MovieTicketBooking.service.theatre;

import com.backend.MovieTicketBooking.dto.TheatreDto;

import java.util.List;

public interface TheatreService {
    TheatreDto addTheatre(TheatreDto theatreDto);

    List<TheatreDto> getAllTheatres();
    TheatreDto updateTheatre(Long id, TheatreDto theatreDto);

    void deleteTheatre(Long id);
}
