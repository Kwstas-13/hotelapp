package com.hotelapp.hotelapp.service;

import com.hotelapp.hotelapp.model.Booking;
import com.hotelapp.hotelapp.model.BookingStatus;
import com.hotelapp.hotelapp.model.Room;
import com.hotelapp.hotelapp.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomService roomService;

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found with id: " + id));
    }

    public Booking createBooking(Booking booking) {
        Room room = roomService.getRoomById(booking.getRoom().getId());
        if (!room.isAvailable()) {
            throw new RuntimeException("Room is not available");
        }
        room.setAvailable(false);
        roomService.updateRoom(room.getId(), room);
        booking.setStatus(BookingStatus.CONFIRMED);
        return bookingRepository.save(booking);
    }

    public Booking cancelBooking(Long id) {
        Booking booking = getBookingById(id);
        booking.setStatus(BookingStatus.CANCELLED);
        Room room = booking.getRoom();
        room.setAvailable(true);
        roomService.updateRoom(room.getId(), room);
        return bookingRepository.save(booking);
    }
}