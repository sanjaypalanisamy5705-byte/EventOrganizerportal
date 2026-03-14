package com.eventportal.service;

import com.eventportal.dto.ApiDtos.*;
import com.eventportal.model.*;
import com.eventportal.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;

@Service @RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepo;
    private final UserRepository userRepo;
    private final RegistrationRepository regRepo;

    public Page<EventResponse> getAll(int page, int size, String search, String category) {
        Pageable pg = PageRequest.of(page, size);
        return eventRepo.searchEvents(search, category, pg).map(this::toResponse);
    }

    public EventResponse getById(Long id) {
        return toResponse(eventRepo.findById(id).orElseThrow());
    }

    public List<EventResponse> getFeatured() {
        return eventRepo.findTop6ByStatusOrderByEventDateAsc(Event.EventStatus.PUBLISHED)
                .stream().map(this::toResponse).toList();
    }

    @Transactional
    public EventResponse create(EventRequest req) {
        User organizer = currentUser();
        Event event = Event.builder()
                .eventName(req.getEventName()).description(req.getDescription())
                .location(req.getLocation()).eventDate(req.getEventDate()).endDate(req.getEndDate())
                .category(req.getCategory() != null ? req.getCategory() : Event.Category.OTHER)
                .capacity(req.getCapacity() != null ? req.getCapacity() : 100)
                .price(req.getPrice() != null ? req.getPrice() : java.math.BigDecimal.ZERO)
                .imageUrl(req.getImageUrl())
                .status(req.getStatus() != null ? req.getStatus() : Event.EventStatus.PUBLISHED)
                .organizer(organizer).build();
        return toResponse(eventRepo.save(event));
    }

    @Transactional
    public EventResponse update(Long id, EventRequest req) {
        Event e = eventRepo.findById(id).orElseThrow();
        if (req.getEventName() != null)  e.setEventName(req.getEventName());
        if (req.getDescription() != null) e.setDescription(req.getDescription());
        if (req.getLocation() != null)   e.setLocation(req.getLocation());
        if (req.getEventDate() != null)  e.setEventDate(req.getEventDate());
        if (req.getEndDate() != null)    e.setEndDate(req.getEndDate());
        if (req.getCategory() != null)   e.setCategory(req.getCategory());
        if (req.getCapacity() != null)   e.setCapacity(req.getCapacity());
        if (req.getPrice() != null)      e.setPrice(req.getPrice());
        if (req.getStatus() != null)     e.setStatus(req.getStatus());
        return toResponse(eventRepo.save(e));
    }

    @Transactional
    public void delete(Long id) { eventRepo.deleteById(id); }

    public List<EventResponse> myEvents() {
        return eventRepo.findByOrganizer_UserIdOrderByEventDateDesc(currentUser().getUserId())
                .stream().map(this::toResponse).toList();
    }

    public DashboardStats dashStats() {
        User u = currentUser();
        return DashboardStats.builder()
                .totalEvents(eventRepo.countPublished())
                .myEvents(eventRepo.countByOrganizerId(u.getUserId()))
                .totalRegistrations(regRepo.countByUserId(u.getUserId()))
                .upcomingEvents(eventRepo.findTop6ByStatusOrderByEventDateAsc(Event.EventStatus.PUBLISHED).size())
                .build();
    }

    private User currentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepo.findByEmail(email).orElseThrow();
    }

    private EventResponse toResponse(Event e) {
        long count = regRepo.countConfirmedByEventId(e.getEventId());
        return EventResponse.builder()
                .eventId(e.getEventId()).eventName(e.getEventName())
                .description(e.getDescription()).location(e.getLocation())
                .eventDate(e.getEventDate()).endDate(e.getEndDate())
                .category(e.getCategory()).capacity(e.getCapacity())
                .price(e.getPrice()).imageUrl(e.getImageUrl()).status(e.getStatus())
                .organizerName(e.getOrganizer().getName())
                .organizerId(e.getOrganizer().getUserId())
                .registeredCount(count)
                .full(count >= e.getCapacity())
                .createdAt(e.getCreatedAt()).build();
    }
}
