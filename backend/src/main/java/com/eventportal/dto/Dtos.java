package com.eventportal.dto;

import com.eventportal.model.Event;
import com.eventportal.model.Registration;
import com.eventportal.model.User;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

// ── Auth ──────────────────────────────────────────────────
class AuthDto {
    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class RegisterRequest {
        private String name, email, password;
        private User.Role role;
        private String phone;
    }

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class LoginRequest {
        private String email, password;
    }

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class AuthResponse {
        private String token, type, name, email, role;
        private Long userId;
    }
}

// ── Event ─────────────────────────────────────────────────
class EventDto {
    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        private String eventName, description, location, imageUrl;
        private LocalDateTime eventDate, endDate;
        private Event.Category category;
        private Integer capacity;
        private BigDecimal price;
        private Event.EventStatus status;
    }

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long eventId;
        private String eventName, description, location, imageUrl;
        private LocalDateTime eventDate, endDate, createdAt;
        private Event.Category category;
        private Integer capacity;
        private BigDecimal price;
        private Event.EventStatus status;
        private String organizerName;
        private Long organizerId;
        private long registeredCount;
        private boolean isFull;
    }
}

// ── Registration ──────────────────────────────────────────
class RegistrationDto {
    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Request {
        private Long eventId;
        private String notes;
    }

    @Data @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long registrationId, eventId, userId;
        private String eventName, userName, ticketCode, status;
        private LocalDateTime registrationDate;
    }
}
