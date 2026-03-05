package com.backend.MovieTicketBooking.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingResponseDto {

    private Long bookingId;

    private String customerName;

    private Integer seatsBooked;

    private Double totalPrice;

    private Long showId;
}