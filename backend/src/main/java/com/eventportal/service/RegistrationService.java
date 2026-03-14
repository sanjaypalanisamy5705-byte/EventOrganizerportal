package com.eventportal.service;

import com.eventportal.dto.ApiDtos.*;
import com.eventportal.model.*;
import com.eventportal.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.UUID;

@Service @RequiredArgsConstructor
public class RegistrationService {

    private final RegistrationRepository regRepo;
    private final EventRepository eventRepo;
    private final UserRepository userRepo;

    @Transactional
    public RegistrationResponse register(RegistrationRequest req) {
        User user = currentUser();
        Event event = eventRepo.findById(req.getEventId()).orElseThrow();

        if (regRepo.existsByEvent_EventIdAndUser_UserId(event.getEventId(), user.getUserId()))
            throw new RuntimeException("Already registered for this event");

        long count = regRepo.countConfirmedByEventId(event.getEventId());
        if (count >= event.getCapacity())
            throw new RuntimeException("Event is at full capacity");

        Registration reg = Registration.builder()
                .event(event).user(user)
                .ticketCode("TKT-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
                .notes(req.getNotes()).build();
        return toResponse(regRepo.save(reg));
    }

    public List<RegistrationResponse> myRegistrations() {
        return regRepo.findByUser_UserId(currentUser().getUserId())
                .stream().map(this::toResponse).toList();
    }

    public List<RegistrationResponse> getParticipants(Long eventId) {
        return regRepo.findByEvent_EventId(eventId).stream().map(this::toResponse).toList();
    }

    @Transactional
    public void cancel(Long regId) {
        Registration r = regRepo.findById(regId).orElseThrow();
        r.setStatus(Registration.RegStatus.CANCELLED);
        regRepo.save(r);
    }

    private User currentUser() {
        return userRepo.findByEmail(
                SecurityContextHolder.getContext().getAuthentication().getName()).orElseThrow();
    }

    private RegistrationResponse toResponse(Registration r) {
        return RegistrationResponse.builder()
                .registrationId(r.getRegistrationId())
                .eventId(r.getEvent().getEventId())
                .userId(r.getUser().getUserId())
                .eventName(r.getEvent().getEventName())
                .userName(r.getUser().getName())
                .ticketCode(r.getTicketCode())
                .status(r.getStatus().name())
                .registrationDate(r.getRegistrationDate()).build();
    }
}
