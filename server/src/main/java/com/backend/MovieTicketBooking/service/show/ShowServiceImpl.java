package com.backend.MovieTicketBooking.service.show;

import com.backend.MovieTicketBooking.dto.ShowDto;
import com.backend.MovieTicketBooking.entity.Movie;
import com.backend.MovieTicketBooking.entity.Show;
import com.backend.MovieTicketBooking.entity.Theatre;
import com.backend.MovieTicketBooking.repository.MovieRepo;
import com.backend.MovieTicketBooking.repository.ShowRepo;
import com.backend.MovieTicketBooking.repository.TheatreRepo;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ShowServiceImpl implements ShowService {

    private final ShowRepo showRepo;
    private final MovieRepo movieRepo;
    private final TheatreRepo theatreRepo;
    private final ModelMapper modelMapper;

    // ADD SHOW
    @Override
    public ShowDto addShow(ShowDto showDto) {

        Movie movie = movieRepo.findById(showDto.getMovieId())
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        Theatre theatre = theatreRepo.findById(showDto.getTheatreId())
                .orElseThrow(() -> new RuntimeException("Theatre not found"));

        Show show = new Show();
        show.setMovie(movie);
        show.setTheatre(theatre);
        show.setShowTime(showDto.getShowTime());
        show.setAvailableSeats(showDto.getAvailableSeats());
        show.setTicketPrice(showDto.getTicketPrice());

        Show savedShow = showRepo.save(show);

        ShowDto response = modelMapper.map(savedShow, ShowDto.class);
        response.setMovieId(movie.getId());
        response.setMovieTitle(movie.getTitle());
        response.setTheatreId(theatre.getId());
        response.setTheatreName(theatre.getName());

        return response;
    }

    // GET ALL SHOWS
    @Override
    public List<ShowDto> getAllShows() {

        return showRepo.findAll()
                .stream()
                .map(show -> {

                    ShowDto dto = modelMapper.map(show, ShowDto.class);

                    dto.setMovieId(show.getMovie().getId());
                    dto.setMovieTitle(show.getMovie().getTitle());

                    dto.setTheatreId(show.getTheatre().getId());
                    dto.setTheatreName(show.getTheatre().getName());

                    return dto;

                })
                .toList();
    }

    // GET SHOWS NEAR USER LOCATION
    @Override
    public List<ShowDto> getShowsNearLocation(double lat, double lng) {

        double radiusKm = 10;

        return showRepo.findAll()
                .stream()
                .filter(show -> {

                    double theatreLat = show.getTheatre().getLatitude();
                    double theatreLng = show.getTheatre().getLongitude();

                    double distance = calculateDistance(
                            lat,
                            lng,
                            theatreLat,
                            theatreLng
                    );

                    return distance <= radiusKm;

                })
                .map(show -> {

                    ShowDto dto = modelMapper.map(show, ShowDto.class);

                    dto.setMovieId(show.getMovie().getId());
                    dto.setMovieTitle(show.getMovie().getTitle());

                    dto.setTheatreId(show.getTheatre().getId());
                    dto.setTheatreName(show.getTheatre().getName());


                    return dto;

                })
                .toList();
    }

    // HAVERSINE DISTANCE CALCULATION
    private double calculateDistance(
            double lat1,
            double lon1,
            double lat2,
            double lon2
    ) {

        final int EARTH_RADIUS = 6371;

        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);

        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1))
                * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2)
                * Math.sin(lonDistance / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return EARTH_RADIUS * c;
    }
    @Override
    public ShowDto updateShow(Long id, ShowDto showDto) {

        Show show = showRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Show not found"));

        Movie movie = movieRepo.findById(showDto.getMovieId())
                .orElseThrow(() -> new RuntimeException("Movie not found"));

        Theatre theatre = theatreRepo.findById(showDto.getTheatreId())
                .orElseThrow(() -> new RuntimeException("Theatre not found"));

        show.setMovie(movie);
        show.setTheatre(theatre);
        show.setShowTime(showDto.getShowTime());
        show.setTicketPrice(showDto.getTicketPrice());
        show.setAvailableSeats(showDto.getAvailableSeats());

        Show updated = showRepo.save(show);

        ShowDto dto = new ShowDto();

        dto.setId(updated.getId());
        dto.setMovieId(movie.getId());
        dto.setMovieTitle(movie.getTitle());
        dto.setTheatreId(theatre.getId());
        dto.setTheatreName(theatre.getName());
        dto.setShowTime(updated.getShowTime());
        dto.setTicketPrice(updated.getTicketPrice());
        dto.setAvailableSeats(updated.getAvailableSeats());

        return dto;
    }

    @Override
    public void deleteShow(Long id) {

        showRepo.deleteById(id);

    }
}