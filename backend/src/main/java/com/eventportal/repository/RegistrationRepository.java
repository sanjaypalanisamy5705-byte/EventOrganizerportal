package com.eventportal.repository;

import com.eventportal.model.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {

    List<Registration> findByEvent_EventId(Long eventId);

    List<Registration> findByUser_UserId(Long userId);

    Optional<Registration> findByEvent_EventIdAndUser_UserId(Long eventId, Long userId);

    boolean existsByEvent_EventIdAndUser_UserId(Long eventId, Long userId);

    @Query("SELECT COUNT(r) FROM Registration r WHERE r.event.eventId = :eventId AND r.status = 'CONFIRMED'")
    long countConfirmedByEventId(@Param("eventId") Long eventId);

    @Query("SELECT COUNT(r) FROM Registration r WHERE r.user.userId = :userId")
    long countByUserId(@Param("userId") Long userId);
}
