package com.backend.MovieTicketBooking.service.theatre;

import com.backend.MovieTicketBooking.dto.TheatreDto;
import com.backend.MovieTicketBooking.entity.Theatre;
import com.backend.MovieTicketBooking.repository.TheatreRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TheatreServiceImpl implements TheatreService {

    private final TheatreRepo theatreRepo;

    @Override
    public TheatreDto addTheatre(TheatreDto theatreDto) {

        Theatre theatre = new Theatre();

        theatre.setName(theatreDto.getName());
        theatre.setCity(theatreDto.getCity());
        theatre.setLatitude(theatreDto.getLatitude());
        theatre.setLongitude(theatreDto.getLongitude());

        Theatre savedTheatre = theatreRepo.save(theatre);

        TheatreDto response = new TheatreDto();

        response.setId(savedTheatre.getId());
        response.setName(savedTheatre.getName());
        response.setCity(savedTheatre.getCity());
        response.setLatitude(savedTheatre.getLatitude());
        response.setLongitude(savedTheatre.getLongitude());

        return response;
    }

    @Override
    public List<TheatreDto> getAllTheatres() {

        return theatreRepo.findAll()
                .stream()
                .map(theatre -> {

                    TheatreDto dto = new TheatreDto();

                    dto.setId(theatre.getId());
                    dto.setName(theatre.getName());
                    dto.setCity(theatre.getCity());
                    dto.setLatitude(theatre.getLatitude());
                    dto.setLongitude(theatre.getLongitude());

                    return dto;

                })
                .toList();
    }
    @Override
    public TheatreDto updateTheatre(Long id, TheatreDto theatreDto) {

        Theatre theatre = theatreRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Theatre not found"));

        theatre.setName(theatreDto.getName());
        theatre.setCity(theatreDto.getCity());
        theatre.setLatitude(theatreDto.getLatitude());
        theatre.setLongitude(theatreDto.getLongitude());

        Theatre updated = theatreRepo.save(theatre);

        TheatreDto response = new TheatreDto();

        response.setId(updated.getId());
        response.setName(updated.getName());
        response.setCity(updated.getCity());
        response.setLatitude(updated.getLatitude());
        response.setLongitude(updated.getLongitude());

        return response;
    }

    @Override
    public void deleteTheatre(Long id) {

        theatreRepo.deleteById(id);

    }
}