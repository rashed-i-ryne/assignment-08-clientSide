# GoodRoots — Community Social Development Events Platform

**Live Client URL:** ``  
**Live Server API URL:** ``

GoodRoots is a full-stack community engagement web application where neighbors discover, organize, and volunteer for local social development initiatives—such as urban tree plantations, lake cleanups, winter clothing drives, blood donation camps, and community kitchens.

## Key Features
- **Authentication & Route Protection:** Email/Password registration (with strict password validation) and Google OAuth powered by Better Auth, paired with JWT-verified REST endpoints (`jose` + JWKS) and reload-safe private routes.
- **Public Event Discovery:** Home page featuring the 6 most recent upcoming events, community photo gallery, and a searchable/filterable Upcoming Events directory showing future initiatives only.
- **Organizer Event CRUD:** Authenticated users can create future-dated events, update event details via modal, and permanently delete their own events with strict backend ownership enforcement.
- **Volunteer Participation Tracking:** One-click event sign-up with duplicate-join prevention, chronological **Joined Events** schedule, and editable user profile settings.
- **Earth & Ember Design System:** Responsive mobile-first layout with hydration-safe Light and Dark theme switching.

## Tech Stack
- **Frontend (`assignment-08`):** Next.js 16 (App Router), React 19, JavaScript (ES6+), Tailwind CSS v4, Better Auth Client (`jwtClient`), Lucide Icons, Sonner
- **Backend (`assignment-08-server`):** Node.js, Express 5, MongoDB Native Driver, Better Auth (`jwt` plugin), `jose`, Zod

## Local Setup

### 1. Backend (`assignment-08-server`)
```bash
npm install
cp .env.example .env
# Fill in MONGODB_URI, BETTER_AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET
npm run dev