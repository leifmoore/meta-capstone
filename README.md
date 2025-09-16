# Little Lemon — React + Vite

A modern, responsive restaurant app featuring a browsable menu with cart + checkout, a multi‑step table booking flow, and simple sign‑in/up screens. Built with React, Vite, Tailwind CSS, React Router, React Hook Form + Zod, and tested with Vitest + Testing Library.

Demo use: add dishes to the cart, proceed through checkout, or book a table by selecting a date and an available time. The booking flow integrates with the Coursera capstone booking API (with a local fallback for offline use).

## Features

- Menu browsing with images, tags, prices, and “Add to Cart”
- Cart with quantity controls and localStorage persistence
- 3‑step checkout: review items → contact details → payment summary
- Table booking flow (2 steps + confirmation) with validation
- Date picker with past dates disabled and dynamic available times
- Booking API integration with robust local fallback
- Responsive layout with desktop top nav + mobile bottom nav
- Accessible forms with labels, aria‑attributes, and focus styles
- Unit + integration tests for booking flow and schema

## Tech Stack

- React 19, React Router 7, Vite 7
- Tailwind CSS 4 with `@tailwindcss/vite`
- React Hook Form + Zod for validation
- Radix primitives where useful (label, popover, dropdown)
- Lucide + React Icons for iconography
- Vitest + Testing Library + JSDOM for tests

## Quick Start

Prerequisites: Node.js 18+ and npm.

1) Install dependencies
- `npm install`

2) Start the dev server
- `npm run dev`
- Open the printed local URL (Vite default is http://localhost:5173)

3) Build and preview
- `npm run build`
- `npm run preview`

## Available Scripts

- `npm run dev`: Start Vite dev server
- `npm run build`: Production build
- `npm run preview`: Preview the production build locally
- `npm run lint`: Run ESLint
- `npm run test`: Run tests in watch mode
- `npm run test:run`: Run tests once (CI‑style)
- `npm run test:ui`: Run Vitest with the UI
- `npm run coverage`: Generate coverage report

## Booking API Notes

The app expects two globals from a booking API script:

- `fetchAPI(date: Date): string[]` → returns available time slots (e.g. ["18:00", "18:30"]) for the given date
- `submitAPI(formData: object): boolean` → returns true/false to indicate booking success

By default, `index.html` loads the remote Coursera capstone script and falls back to a local copy if the remote is blocked:

- Remote: `https://courseraap.github.io/capstone/api.js`
- Local fallback: `public/api.js`

This ensures the booking flow works offline or when the remote script is unavailable.

Relevant files:
- `index.html:1` — includes the remote script and fallback injection
- `public/api.js:1` — local fallback that implements `fetchAPI` and `submitAPI`
- `src/components/forms/TableBookingFlow.jsx:1` — consumes the API and orchestrates the steps

## Testing

The project uses Vitest + Testing Library with a JSDOM environment and a small test setup.

- Run tests: `npm run test`
- One‑off run: `npm run test:run`
- UI mode: `npm run test:ui`
- Coverage: `npm run coverage`

Key tests:
- `src/__tests__/TableBookingFlow.test.jsx:1` — end‑to‑end of the booking flow using a mocked DatePicker and stubbed booking API
- `src/__tests__/bookingsSchema.test.js:1` — schema validation for booking form fields

Test setup and utilities:
- `vite.config.js:1` — configures test environment and setup files
- `src/setupTests.js:1` — Testing Library + JSDOM setup, cleans up between tests, provides safe booking API defaults
- `src/test-utils.jsx:1` — wraps components with Router, Theme, Cart, and Auth providers

## Project Structure

High‑level directories:

- `src/pages/` — top‑level views (`Home`, `Menu`, `Book`, `Order`, `SignIn`, etc.)
- `src/components/` — UI building blocks and domain components
  - `forms/` — `TableBookingFlow`, `CheckoutFormFlow`, `SignInForm`, `SignUpForm`
  - `ui/` — small, reusable UI primitives (button, card, input, etc.)
- `src/context/` — `auth-context`, `cart-context` providers
- `src/data/` — static `menu.js`, `reviews.js` content
- `src/lib/` — utilities like `formatPrice`, `formatStars`, `bookingsSchema`, `ScrollToTop`
- `src/__tests__/` — Vitest test suites
- `public/` — static assets (images) and `api.js` booking fallback

Routing lives in `src/App.jsx:1`, wrapped by providers in `src/main.jsx:1`. Aliases are configured so `@/` resolves to `src/` (`vite.config.js:1`).

## Accessibility

- Semantic form inputs with associated `<label>` elements
- `aria-invalid`, `aria-describedby` and clear error messaging
- Keyboard‑friendly buttons, focus outlines, and sensible tab order
- Reduced motion respect where applicable; image `alt` text for content images
- Date picker disables past dates; booking flow guards against unavailable times

## Deployment

This is a client‑side app built with Vite; the output is static and can be hosted on any static host (e.g., Netlify, Vercel, GitHub Pages).

Tips:
- Ensure the contents of `public/` are served from the site root so the local `api.js` fallback is available.
- If deploying to a sub‑path on GitHub Pages, configure your base path in Vite if needed.

## Acknowledgements

- Coursera Meta Front‑End Developer Capstone booking API shape and requirements
- Radix UI primitives and Lucide icons

—

For questions or to suggest improvements, please open an issue or PR.
