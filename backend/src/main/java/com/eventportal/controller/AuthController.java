package com.eventportal.controller;

import com.eventportal.dto.ApiDtos.*;
import com.eventportal.model.User;
import com.eventportal.repository.UserRepository;
import com.eventportal.security.JwtUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authManager;
    private final UserRepository userRepo;
    private final PasswordEncoder encoder;
    private final JwtUtils jwt;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest req) {
        if (userRepo.existsByEmail(req.getEmail()))
            return ResponseEntity.badRequest().body("Email already registered");

        User user = User.builder()
                .name(req.getName()).email(req.getEmail())
                .password(encoder.encode(req.getPassword()))
                .role(req.getRole() != null ? req.getRole() : User.Role.ATTENDEE)
                .phone(req.getPhone()).build();
        userRepo.save(user);
        return ResponseEntity.ok("Registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
        String token = jwt.generate(req.getEmail());
        User user = userRepo.findByEmail(req.getEmail()).orElseThrow();
        return ResponseEntity.ok(AuthResponse.builder()
                .token(token).type("Bearer")
                .userId(user.getUserId()).name(user.getName())
                .email(user.getEmail()).role(user.getRole().name())
                .build());
    }
}
