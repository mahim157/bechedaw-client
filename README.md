# Bechedaw.com — Client (Frontend)

Role-based community buy & sell marketplace frontend for pre-owned goods, built with Next.js (App Router), TypeScript, Tailwind CSS, and Better Auth.

## Purpose
Delivers a responsive, verified marketplace interface where buyers, sellers, and admins can browse listings, manage orders and reviews, track role-specific dashboards, and interact with the Bechedaw Assistant while keeping authentication and payments secure.

## Live URLs
- **Client App:** `https://bechedaw-client-vert.vercel.app`
- **Server API:** `https://bechedaw-server-xi.vercel.app`

## Key Features
- Role-based dashboards for **User (Buyer)**, **Seller** (pending/approved flow), and **Admin**.
- Listing browse, search, category/price/condition/location filtering, sorting, and pagination.
- Better Auth integration (`better-auth`) with session/JWT handling and protected routes.
- Checkout flow integration, order tracking, wishlist, buyer reviews, and dashboard charts (`recharts`).
- **Bechedaw Assistant** chat UI connected to the backend AI endpoint.

## Test Credentials (All Roles)
> Replace with real demo accounts before final submission.
- **Admin:** `admin@example.com` / `AdminPass123`
- **Seller (Approved):** `seller@example.com` / `SellerPass123`
- **User (Buyer):** `user@example.com` / `UserPass123`

## Environment Variables (`.env.local` / Vercel)
- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_BETTER_AUTH_URL`

## NPM Packages Used
### Dependencies
- `axios` (`^1.7.7`)
- `better-auth` (`^1.1.0`)
- `framer-motion` (`^11.11.0`)
- `lucide-react` (`^0.454.0`)
- `next` (`14.2.15`)
- `react` (`^18.3.1`)
- `react-dom` (`^18.3.1`)
- `react-hot-toast` (`^2.4.1`)
- `recharts` (`^2.13.3`)

### Dev Dependencies
- `@types/node` (`^20`)
- `@types/react` (`^18`)
- `@types/react-dom` (`^18`)
- `autoprefixer` (`^10.4.20`)
- `postcss` (`^8`)
- `tailwindcss` (`^3.4.1`)
- `typescript` (`^5`)

## Local Setup
```bash
npm install
npm run dev