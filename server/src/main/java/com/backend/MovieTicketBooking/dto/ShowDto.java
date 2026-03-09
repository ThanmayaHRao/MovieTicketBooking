package com.backend.MovieTicketBooking.dto;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ShowDto {

    private Long id;

    private Long movieId;
    private String movieTitle;

    private Long theatreId;
    private String theatreName;

    private LocalDateTime showTime;
    private Double ticketPrice;
    private Integer availableSeats;


}