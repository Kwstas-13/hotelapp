package com.hotelapp.hotelapp.repository;

import com.hotelapp.hotelapp.model.Room;
import com.hotelapp.hotelapp.model.RoomType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByAvailableTrue();
    List<Room> findByType(RoomType type);
}