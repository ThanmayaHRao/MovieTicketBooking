package com.backend.MovieTicketBooking.controller;

import com.backend.MovieTicketBooking.dto.TheatreDto;
import com.backend.MovieTicketBooking.service.theatre.TheatreService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/theatres")
@RequiredArgsConstructor
public class TheatreController {

    private final TheatreService theatreService;

    @PostMapping
    public TheatreDto addTheatre(@RequestBody TheatreDto theatreDto) {
        return theatreService.addTheatre(theatreDto);
    }

    @GetMapping
    public List<TheatreDto> getAllTheatres() {
        return theatreService.getAllTheatres();
    }
    @PutMapping("/{id}")
    public TheatreDto updateTheatre(@PathVariable Long id,
                                    @RequestBody TheatreDto theatreDto) {
        return theatreService.updateTheatre(id, theatreDto);
    }

    @DeleteMapping("/{id}")
    public void deleteTheatre(@PathVariable Long id) {
        theatreService.deleteTheatre(id);
    }
}