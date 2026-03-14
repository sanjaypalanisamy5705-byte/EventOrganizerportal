# EventPortal — Event Organizer Portal

Full-stack event management platform built with **React.js**, **Spring Boot 3**, and **MySQL 8**.

---

## Architecture

```
┌──────────────────────────────────────────────────────────────┐
│  Presentation   │  React 18 + React Router + Axios           │
├──────────────────────────────────────────────────────────────┤
│  Application    │  Spring Boot 3.2 + Spring Security + JWT   │
├──────────────────────────────────────────────────────────────┤
│  Data           │  MySQL 8 + Spring Data JPA + Hibernate      │
└──────────────────────────────────────────────────────────────┘
```

---

## Quick Start

### Prerequisites
| Tool     | Version |
|----------|---------|
| Java     | 22+     |
| Maven    | 3.8+    |
| Node.js  | 18+     |
| MySQL    | 8.0+    |

### 1 — Database
```bash
mysql -u root -p
source database/schema.sql
```

### 2 — Backend
```bash
cd backend
# Edit src/main/resources/application.properties → set your MySQL password
mvn clean install -DskipTests
mvn spring-boot:run
# Runs on http://localhost:8080
```

### 3 — Frontend
```bash
cd frontend
npm install
npm start
# Opens at http://localhost:3000
```

---

## Demo Logins
| Email | Password | Role |
|-------|----------|------|
| admin@eventportal.com | Admin@123 | ADMIN |
| organizer@eventportal.com | Admin@123 | ORGANIZER |
| attendee@eventportal.com | Admin@123 | ATTENDEE |

---

## API Reference

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login → JWT |

### Events
| Method | Endpoint | Auth |
|--------|----------|------|
| GET | /api/events | Public |
| GET | /api/events/featured | Public |
| GET | /api/events/{id} | Public |
| POST | /api/events | ORGANIZER/ADMIN |
| PUT | /api/events/{id} | ORGANIZER/ADMIN |
| DELETE | /api/events/{id} | ORGANIZER/ADMIN |
| GET | /api/events/my-events | ORGANIZER |
| GET | /api/events/dashboard/stats | Any auth |

### Registrations
| Method | Endpoint | Auth |
|--------|----------|------|
| POST | /api/events/register | Any auth |
| GET | /api/events/my-registrations | Any auth |
| GET | /api/events/participants/{id} | ORGANIZER/ADMIN |
| DELETE | /api/events/registrations/{id} | Any auth |

---

## Pages

| Route | Page |
|-------|------|
| / | Home with featured events |
| /events | All events with search/filter |
| /events/:id | Event detail + registration |
| /login | Login |
| /register | Sign up |
| /dashboard | Stats dashboard |
| /create-event | Create new event |
| /my-events | Organizer's events |
| /my-registrations | User's tickets |

---

## Project Structure

```
event-portal/
├── database/schema.sql
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/eventportal/
│       ├── EventPortalApplication.java
│       ├── model/          User, Event, Registration
│       ├── repository/     JPA repositories
│       ├── service/        EventService, RegistrationService
│       ├── controller/     AuthController, EventController
│       ├── dto/            ApiDtos
│       ├── security/       JwtUtils, JwtAuthFilter
│       └── config/         SecurityConfig
└── frontend/
    ├── package.json
    └── src/
        ├── App.jsx
        ├── context/AuthContext.jsx
        ├── services/api.js
        ├── components/
        │   ├── layout/    Navbar, Footer
        │   ├── events/    EventCard
        │   └── dashboard/ DashboardStats
        ├── pages/
        │   ├── HomePage.jsx
        │   ├── AuthPages.jsx   (Login, Register)
        │   └── Pages.jsx       (Dashboard, Events, Detail, Create, MyEvents, MyRegs)
        └── styles/global.css
```
