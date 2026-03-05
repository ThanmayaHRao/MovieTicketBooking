package com.backend.MovieTicketBooking.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String customerName;

    private Integer seatsBooked;

    private Double totalPrice;

    @ManyToOne
    @JoinColumn(name = "show_id")
    private Show show;
}