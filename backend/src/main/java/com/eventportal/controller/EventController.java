package com.eventportal.controller;

import com.eventportal.dto.ApiDtos.*;
import com.eventportal.service.EventService;
import com.eventportal.service.RegistrationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/events") @RequiredArgsConstructor
public class EventController {

    private final EventService eventService;
    private final RegistrationService regService;

    @GetMapping
    public ResponseEntity<?> getAll(
            @RequestParam(defaultValue = "0")  int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(required = false)    String search,
            @RequestParam(required = false)    String category) {
        return ResponseEntity.ok(eventService.getAll(page, size, search, category));
    }

    @GetMapping("/featured")
    public ResponseEntity<?> featured() { return ResponseEntity.ok(eventService.getFeatured()); }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.getById(id));
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody EventRequest req) {
        return ResponseEntity.ok(eventService.create(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody EventRequest req) {
        return ResponseEntity.ok(eventService.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        eventService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/my-events")
    public ResponseEntity<?> myEvents() { return ResponseEntity.ok(eventService.myEvents()); }

    @GetMapping("/dashboard/stats")
    public ResponseEntity<?> stats() { return ResponseEntity.ok(eventService.dashStats()); }

    // Registration endpoints
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegistrationRequest req) {
        return ResponseEntity.ok(regService.register(req));
    }

    @GetMapping("/my-registrations")
    public ResponseEntity<?> myRegistrations() { return ResponseEntity.ok(regService.myRegistrations()); }

    @GetMapping("/participants/{eventId}")
    public ResponseEntity<?> participants(@PathVariable Long eventId) {
        return ResponseEntity.ok(regService.getParticipants(eventId));
    }

    @DeleteMapping("/registrations/{id}")
    public ResponseEntity<?> cancelReg(@PathVariable Long id) {
        regService.cancel(id);
        return ResponseEntity.noContent().build();
    }
}
