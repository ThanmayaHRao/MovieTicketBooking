package com.backend.MovieTicketBooking.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TheatreDto {

    private Long id;

    private String name;

    private String city;

    private Double latitude;

    private Double longitude;
}