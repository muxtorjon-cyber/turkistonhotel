# Turkiston Hotel Booking

Turkiston Hotel Booking is a full-stack hotel booking web application built with Next.js, Tailwind CSS, Framer Motion, MongoDB, Mongoose, and JWT authentication.

## Features

- JWT-based authentication with role-based access for guest, staff, and admin users
- Public hotel experience pages: home, about, rooms, room details, booking, gallery, services, testimonials, and contact
- Guest profile with booking history and profile management
- Staff/admin dashboard for room management, booking approvals, and user management
- REST API routes under `/api/auth`, `/api/users`, `/api/rooms`, and `/api/bookings`
- Tailwind-based premium UI, glassmorphism styling, responsive layout, dark/light mode, Framer Motion transitions, and toast notifications

## Tech Stack

- Next.js (Pages Router)
- React + TypeScript
- Tailwind CSS
- Framer Motion
- MongoDB + Mongoose
- JWT + bcryptjs

## Project Structure

- `components` reusable UI building blocks
- `pages` application screens and API routes
- `hooks` custom React hooks
- `services` HTTP client utilities
- `utils` shared helpers, auth, validation, and database logic
- `models` Mongoose schemas
- `controllers` backend business logic
- `routes` reserved for future modular route extraction
- `middleware` reserved for future shared middleware expansion
- `contexts` app state providers for auth and theme
- `data` placeholder content and fallback room data

## Getting Started

1. Install dependencies:
   - `npm install`
2. Copy `.env.example` to `.env.local` and configure:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_APP_URL`
3. Start the development server:
   - `npm run dev`
4. Open `http://localhost:3000`

## MongoDB Setup Notes

- Create at least one staff or admin user directly in MongoDB or update an existing user role after registration.
- Room data can be created from the admin dashboard. The frontend also includes placeholder fallback rooms for initial UI rendering.

## Production Notes

- Replace placeholder image URLs with your real asset links.
- Set a strong `JWT_SECRET` in production.
- Use MongoDB Atlas or a production-grade managed database.
- Consider adding image upload storage, rate limiting, audit logs, and email notifications before launch.


