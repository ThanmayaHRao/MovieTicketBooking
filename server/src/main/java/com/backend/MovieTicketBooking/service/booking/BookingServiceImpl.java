package com.backend.MovieTicketBooking.service.booking;

import com.backend.MovieTicketBooking.dto.BookingRequestDto;
import com.backend.MovieTicketBooking.dto.BookingResponseDto;
import com.backend.MovieTicketBooking.entity.Booking;
import com.backend.MovieTicketBooking.entity.Show;
import com.backend.MovieTicketBooking.repository.BookingRepo;
import com.backend.MovieTicketBooking.repository.ShowRepo;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepo bookingRepo;
    private final ShowRepo showRepo;

    @Transactional
    @Override
    public BookingResponseDto bookTicket(BookingRequestDto request) {

        // find show
        Show show = showRepo.findById(request.getShowId())
                .orElseThrow(() -> new RuntimeException("Show not found"));

        // check seat availability
        if (show.getAvailableSeats() < request.getSeats()) {
            throw new RuntimeException("Not enough seats available");
        }

        // reduce seats
        show.setAvailableSeats(show.getAvailableSeats() - request.getSeats());
        showRepo.save(show);

        // create booking
        Booking booking = new Booking();
        booking.setCustomerName(request.getCustomerName());
        booking.setSeatsBooked(request.getSeats());
        booking.setShow(show);
        booking.setTotalPrice(request.getSeats() * show.getTicketPrice());

        Booking savedBooking = bookingRepo.save(booking);

        // prepare response
        BookingResponseDto response = new BookingResponseDto();
        response.setBookingId(savedBooking.getId());
        response.setCustomerName(savedBooking.getCustomerName());
        response.setSeatsBooked(savedBooking.getSeatsBooked());
        response.setTotalPrice(savedBooking.getTotalPrice());
        response.setShowId(show.getId());

        return response;
    }

    @Override
    public List<BookingResponseDto> getAllBookings() {

        return bookingRepo.findAll()
                .stream()
                .map(b -> new BookingResponseDto(
                        b.getId(),
                        b.getCustomerName(),
                        b.getSeatsBooked(),
                        b.getTotalPrice(),
                        b.getShow().getId()
                ))
                .toList();
    }
}