package com.backend.MovieTicketBooking.controller;

import com.backend.MovieTicketBooking.dto.ShowDto;
import com.backend.MovieTicketBooking.service.show.ShowService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/shows")
@RequiredArgsConstructor
public class ShowController {

    private final ShowService showService;

    @PostMapping
    public ShowDto addShow(@RequestBody ShowDto showDto) {
        return showService.addShow(showDto);
    }

    @GetMapping
    public List<ShowDto> getAllShows() {
        return showService.getAllShows();
    }

    @GetMapping("/nearby")
    public List<ShowDto> getNearbyShows(
            @RequestParam double lat,
            @RequestParam double lng) {

        return showService.getShowsNearLocation(lat, lng);
    }
    @PutMapping("/{id}")
    public ShowDto updateShow(@PathVariable Long id,
                              @RequestBody ShowDto showDto) {
        return showService.updateShow(id, showDto);
    }

    @DeleteMapping("/{id}")
    public void deleteShow(@PathVariable Long id) {
        showService.deleteShow(id);
    }
}