-- ============================================================
--  Event Organizer Portal — MySQL Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS event_portal_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE event_portal_db;

-- ------------------------------------------------------------
-- Users
-- ------------------------------------------------------------
CREATE TABLE users (
    user_id    BIGINT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100)  NOT NULL,
    email      VARCHAR(150)  UNIQUE NOT NULL,
    password   VARCHAR(255)  NOT NULL,
    role       ENUM('ADMIN','ORGANIZER','ATTENDEE') NOT NULL DEFAULT 'ATTENDEE',
    phone      VARCHAR(20),
    avatar_url VARCHAR(500),
    is_active  BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- Events
-- ------------------------------------------------------------
CREATE TABLE events (
    event_id     BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_name   VARCHAR(200) NOT NULL,
    description  TEXT,
    location     VARCHAR(300),
    event_date   DATETIME NOT NULL,
    end_date     DATETIME,
    category     ENUM('CONFERENCE','WORKSHOP','SEMINAR','NETWORKING','CONCERT','SPORTS','OTHER') DEFAULT 'OTHER',
    capacity     INT DEFAULT 100,
    price        DECIMAL(10,2) DEFAULT 0.00,
    image_url    VARCHAR(500),
    status       ENUM('DRAFT','PUBLISHED','CANCELLED','COMPLETED') DEFAULT 'PUBLISHED',
    organizer_id BIGINT NOT NULL,
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (organizer_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- Registrations
-- ------------------------------------------------------------
CREATE TABLE registrations (
    registration_id   BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_id          BIGINT NOT NULL,
    user_id           BIGINT NOT NULL,
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status            ENUM('CONFIRMED','CANCELLED','WAITLISTED') DEFAULT 'CONFIRMED',
    ticket_code       VARCHAR(50) UNIQUE,
    notes             TEXT,
    UNIQUE KEY unique_event_user (event_id, user_id),
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id)  REFERENCES users(user_id)  ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- Indexes
-- ------------------------------------------------------------
CREATE INDEX idx_events_date       ON events(event_date);
CREATE INDEX idx_events_organizer  ON events(organizer_id);
CREATE INDEX idx_events_status     ON events(status);
CREATE INDEX idx_events_category   ON events(category);
CREATE INDEX idx_reg_event         ON registrations(event_id);
CREATE INDEX idx_reg_user          ON registrations(user_id);

-- ------------------------------------------------------------
-- Seed data  (password = Admin@123 — bcrypt)
-- ------------------------------------------------------------
INSERT INTO users (name, email, password, role) VALUES
('Super Admin',    'admin@eventportal.com',     '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lLwq', 'ADMIN'),
('Alice Organizer','organizer@eventportal.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lLwq', 'ORGANIZER'),
('Bob Attendee',   'attendee@eventportal.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lLwq', 'ATTENDEE');

INSERT INTO events (event_name, description, location, event_date, end_date, category, capacity, price, status, organizer_id) VALUES
('React Summit 2026',       'Deep-dive into React 18+ features and ecosystem',    'Chennai Convention Centre', '2026-04-15 09:00:00', '2026-04-15 17:00:00', 'CONFERENCE', 300, 499.00, 'PUBLISHED', 2),
('Spring Boot Masterclass',  'Hands-on Spring Boot 3 & Microservices workshop',   'Online (Zoom)',             '2026-04-22 10:00:00', '2026-04-22 16:00:00', 'WORKSHOP',   50,  299.00, 'PUBLISHED', 2),
('DevOps Networking Night',  'Connect with DevOps engineers over dinner',          'The Leela Palace, Chennai', '2026-05-05 18:30:00', '2026-05-05 22:00:00', 'NETWORKING', 80,  150.00, 'PUBLISHED', 2),
('AI & ML Conference 2026',  'Latest trends in artificial intelligence',           'IIT Madras, Chennai',       '2026-05-20 08:00:00', '2026-05-21 18:00:00', 'CONFERENCE', 500,  0.00, 'PUBLISHED', 2),
('UI/UX Design Workshop',    'Learn modern design systems and Figma workflows',    'Tidel Park, Coimbatore',   '2026-06-10 09:00:00', '2026-06-10 17:00:00', 'WORKSHOP',   30,  199.00, 'PUBLISHED', 2),
('Startup Pitch Night',      'Watch 10 startups pitch to top investors',           'T-Hub, Hyderabad',         '2026-06-25 17:00:00', '2026-06-25 21:00:00', 'NETWORKING', 200,   0.00, 'PUBLISHED', 2);

INSERT INTO registrations (event_id, user_id, ticket_code, status) VALUES
(1, 3, 'TKT-001-2026', 'CONFIRMED'),
(3, 3, 'TKT-003-2026', 'CONFIRMED'),
(4, 3, 'TKT-004-2026', 'CONFIRMED');
