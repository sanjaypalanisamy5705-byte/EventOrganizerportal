package com.eventportal.model;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.time.LocalDateTime;

@Entity @Table(name = "registrations",
    uniqueConstraints = @UniqueConstraint(columnNames = {"event_id","user_id"}))
@Data @NoArgsConstructor @AllArgsConstructor @Builder
@EntityListeners(AuditingEntityListener.class)
public class Registration {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "registration_id")
    private Long registrationId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "event_id", nullable = false)
    private Event event;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @CreatedDate @Column(name = "registration_date", updatable = false)
    private LocalDateTime registrationDate;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private RegStatus status = RegStatus.CONFIRMED;

    @Column(name = "ticket_code", unique = true, length = 50)
    private String ticketCode;

    @Column(columnDefinition = "TEXT")
    private String notes;

    public enum RegStatus { CONFIRMED, CANCELLED, WAITLISTED }
}
