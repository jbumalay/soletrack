# SoleTrack

A fictional marketplace concept for Bicol heritage footwear — a complete storefront, seller workspace, and admin console built as a portfolio showcase for modern full-stack web applications.

> SoleTrack is a demonstration project for portfolio and learning purposes. It does not represent a real store: no payments are processed, no orders are shipped, and all products, stores, reviews, and customer details are made-up sample data.

## Overview

SoleTrack imagines how a regional marketplace for Filipino artisan footwear might work online: customers browse handcrafted abaca and woven slippers, sellers manage their own storefronts and inventory, and an administrator keeps the whole marketplace running from a single dashboard.

Rather than a static mock-up, the project is a working demo you can click through — add items to a cart, apply a voucher, check out, track an order, request a return, approve it as the seller, or mark it as paid as the admin. The goal is to show how a polished customer experience and the day-to-day business tools behind it fit together in one product.

This project was built to showcase:

- a warm, product-first shopping experience grounded in Bicolano craft and identity
- a realistic marketplace with distinct customer, seller, and administrator roles
- end-to-end order flows — cart, checkout, shipping, returns, and payment status
- dashboards and reports that turn demo activity into readable business metrics
- a responsive, installable web app (PWA) that feels at home on phone and desktop

## What you can explore

**As a customer**
- Browse, search, sort, and page through the artisan catalog
- Visit each seller's storefront and read product reviews
- Add items to a cart, use the `WELCOME10` voucher, and check out with free-shipping logic
- Track orders, cancel an order, request a return, and leave a review after delivery

**As a seller**
- Manage products, sizes, and stock from a dedicated seller dashboard
- Confirm, ship, or deliver orders and review sales reports
- Approve return requests and mark seller-handled orders as paid

**As an administrator**
- See marketplace totals, revenue, and top sellers at a glance
- Approve pending seller accounts and moderate users
- Manage categories, sizes, and promotional voucher codes
- Search every order and review its full detail and status history

## Features

- Full storefront with catalog search, sorting, pagination, and product detail pages
- Cart, checkout, and order tracking with a working discount-code flow
- Customer account dashboard with order history and returns
- Seller portal for products, inventory, orders, reviews, store profile, and reports
- Admin console for users, categories, sizes, promo codes, orders, and reports
- Role-based access control with secure password hashing and timed sessions
- Installable progressive web app with offline-friendly catalog loading
- Seeded demo data ready on first launch: 4 artisan stores, 15 products, 14 sample orders, and a live demo voucher

## Demo accounts

All demo accounts, passwords, and role notes are listed in [`ACCOUNTS.md`](./ACCOUNTS.md). In short:

| Role | Email | Password | Where to go |
|---|---|---|---|
| Admin | `demo-admin@soletrack.com` | `demo123` | `/admin` |
| Seller | `bicolartisan@soletrack.com` | `seller123` | `/seller` |
| Customer | `juan.delacruz@example.com` | `customer123` | `/` |

> These credentials are intentionally simple and public for demo use only. Public deployments should run with `DEMO_MODE=true` (see `.env.example`), which disables destructive actions and restores the demo accounts on boot.

## Design direction

The visual language pairs traditional Filipino craft with a calm, modern storefront:

- warm neutral surfaces and earthy accent tones inspired by abaca and natural fibers
- clean product-led cards with generous imagery and clear pricing
- distinct but consistent identities for the customer shop, seller studio, and admin console
- subtle motion and soft transitions that support browsing rather than distract from it
- mobile-first layouts that scale cleanly to wide desktop screens

## Tech stack

- [React 19](https://react.dev/) + [React Router 7](https://reactrouter.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Vite 6](https://vitejs.dev/) with a progressive web app plugin
- [Express 4](https://expressjs.com/) + [MySQL](https://www.mysql.com/) / MariaDB
- [Recharts](https://recharts.org/) for seller and admin reporting

## Getting started

You will need Node.js 20+ and a running MySQL or MariaDB server (XAMPP works).

```bash
cp .env.example .env    # set DB_PORT=3306 if you use XAMPP
npm install
npm run dev
```

Open `http://localhost:3000`. The first launch creates the database tables and seeds the demo data automatically.

## Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the app locally with the development server |
| `npm run build` | Build the production-ready frontend and server bundle |
| `npm start` | Run the built production server |
| `npm run lint` | Type-check the project |
| `npm run clean` | Remove the build output folder |

## Project structure

```text
.
├── ACCOUNTS.md            # demo account table and public-demo notes
├── LICENSE.md             # MIT license
├── README.md
├── .env.example           # environment template (no secrets)
├── server.ts              # application entry point
├── server/                # API, database, seed data, and auth
├── src/                   # React storefront, seller portal, and admin console
├── public/                # app icons and screenshots
├── scripts/               # helper scripts for app assets
└── docs/                  # technical reference and design notes
```

For architecture, API contracts, data model, and setup details, see the documentation in [`docs/`](./docs/).

## Accessibility notes

- semantic structure and clear heading hierarchy across storefront and dashboards
- visible keyboard focus states and labeled form controls
- validation messages that explain what to fix
- reduced-motion support for transitions and animations

## License

[MIT](./LICENSE.md) © 2026 Jerome Andrei Abumalay

## Notes

SoleTrack is best understood as a working portfolio demonstration of an online marketplace. It shows that a regional artisan brand can have both a memorable customer storefront and the practical tools a seller or administrator needs to run it day to day.
