package com.eventportal.repository;

import com.eventportal.model.Event;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {

    @Query("""
        SELECT e FROM Event e
        WHERE e.status = 'PUBLISHED'
          AND (:search IS NULL OR LOWER(e.eventName) LIKE LOWER(CONCAT('%',:search,'%'))
               OR LOWER(e.location) LIKE LOWER(CONCAT('%',:search,'%')))
          AND (:category IS NULL OR e.category = :category)
        ORDER BY e.eventDate ASC
        """)
    Page<Event> searchEvents(@Param("search") String search,
                              @Param("category") String category,
                              Pageable pageable);

    List<Event> findByOrganizer_UserIdOrderByEventDateDesc(Long organizerId);

    @Query("SELECT COUNT(e) FROM Event e WHERE e.organizer.userId = :orgId AND e.status = 'PUBLISHED'")
    long countByOrganizerId(@Param("orgId") Long orgId);

    @Query("SELECT COUNT(e) FROM Event e WHERE e.status = 'PUBLISHED'")
    long countPublished();

    List<Event> findTop6ByStatusOrderByEventDateAsc(Event.EventStatus status);
}
