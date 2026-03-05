package com.backend.MovieTicketBooking.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingRequestDto {

    private String customerName;

    private Long showId;

    private Integer seats;
}