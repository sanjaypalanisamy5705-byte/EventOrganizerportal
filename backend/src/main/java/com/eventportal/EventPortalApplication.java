package com.eventportal;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class EventPortalApplication {
    public static void main(String[] args) {
        SpringApplication.run(EventPortalApplication.class, args);
    }
}
