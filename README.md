# Nami's Collection

A complete full-stack Next.js women's fashion boutique with secure JWT authentication and role-based access control. The frontend and the API (Next.js route handlers under `frontend/src/app/api`) run as one app.

## Features

- Elegant responsive boutique UI
- Public home, shop, about and contact pages
- Registration and login with bcrypt password hashing
- HTTP-only JWT cookie support plus bearer-token support
- Protected normal-user and admin dashboards
- Admin user search, role updates and deletion
- Own-profile viewing and editing with secure password updates
- Backend-enforced role restrictions
- Product detail pages, a persistent cart and account-linked order checkout
- A dedicated modest-wear collection and validated 11-digit checkout phone numbers

## Tech Stack

Next.js (App Router, frontend + API route handlers), React, Axios, MongoDB, Mongoose, bcryptjs, JWT and CSS.

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB running locally or a MongoDB Atlas connection

## Installation

```bash
cd frontend
npm install
copy .env.example .env.local
```

Update `frontend/.env.local` with a real `MONGO_URI` and a strong random `JWT_SECRET`.

## Create the Initial Admin

Set `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `frontend/.env.local`, then run:

```bash
cd frontend
npm run create-admin
```

The script creates or promotes the configured account to `admin`.

## Run the Project

One command runs the site and the API together:

```bash
cd frontend
npm run dev
```

Open `http://localhost:3000`. The API is served by the same app at `/api` — no separate backend process and no API URL configuration is needed.

For a zero-setup demo with an in-memory database (data is discarded on exit):

```bash
cd frontend
npm run dev:local
```

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/logout` | Public |
| GET | `/api/auth/profile` | Authenticated |
| GET | `/api/users` | Admin |
| GET | `/api/users/:id` | Owner or Admin |
| PUT | `/api/users/:id` | Owner or Admin |
| DELETE | `/api/users/:id` | Admin |
| POST | `/api/orders` | Authenticated customer |
| GET | `/api/orders/mine` | Authenticated customer |

## Testing Accounts

1. Register a customer through `/signup`. The public API always assigns `role: "user"`.
2. Log in to test the customer dashboard and profile editing.
3. Seed the admin account, then log in through `/login`.
4. In the admin dashboard, verify user listing, search, role updates and deletion.
5. From Shop, open a product, add it to the cart, and complete checkout while logged in. Orders are stored with server-calculated prices; the current checkout uses cash on delivery.

Normal users receive `403 Forbidden` for admin-only APIs and cannot change their own role or modify another user's account.

## Deploy to Vercel

The root `vercel.json` configures the single Next.js app in `frontend` as one Vercel service. Import the repository with its root directory set to the repository root. The site and the API are served together: pages at `/` and the API under `/api`, with direct links supported.

Add these environment variables in the Vercel project settings:

| Variable | Required | Value |
|---|---|---|
| `MONGO_URI` | Yes | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Yes | A strong, private signing secret |
| `NEXT_PUBLIC_SITE_URL` | No | Your public site URL, used for sitemap/SEO links |
| `NEXT_PUBLIC_API_URL` | No | Only if the API is hosted on a different origin; defaults to `/api` |
| `JWT_EXPIRES_IN` | No | Token lifetime; defaults to `7d` |

No `CLIENT_URL`, `PORT` or `VITE_API_URL` is needed anymore — the API runs in the same app and origin. `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` are only needed when running the one-time `npm run create-admin` script, not for normal app runtime. In MongoDB Atlas, allow network access from anywhere (0.0.0.0/0) so Vercel's servers can connect.

## Local In-Memory Database

For a quick local demo without a MongoDB service installed, run `npm run dev:local` in `frontend`. It starts a temporary MongoDB instance in memory and serves the whole app (site + API) on port 3000; users and orders are cleared when it stops. Set `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` to have an admin account seeded for the demo. For persistent data, configure `MONGO_URI` and run `npm run dev`.
