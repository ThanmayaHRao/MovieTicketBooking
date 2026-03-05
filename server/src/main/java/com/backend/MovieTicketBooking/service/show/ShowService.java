package com.backend.MovieTicketBooking.service.show;

import com.backend.MovieTicketBooking.dto.ShowDto;

import java.util.List;

public interface ShowService {
    ShowDto addShow(ShowDto showDto);

    List<ShowDto> getAllShows();

    List<ShowDto> getShowsNearLocation(double lat, double lng);
    ShowDto updateShow(Long id, ShowDto showDto);

    void deleteShow(Long id);
}
