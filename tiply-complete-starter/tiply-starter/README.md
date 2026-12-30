# Tiply starter

A black-and-gold Next.js prototype for creator profiles and donation previews.

## Requirements
- Node.js 20.11 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Pages
- `/` landing page
- `/dashboard` sample creator dashboard
- `/profile/amina` sample creator profile

## Important
This is a front-end prototype only. It does not collect, store, transfer, or pay out money. All figures and transactions are fictional. The database SQL is a starting point, not a production-ready payment system.

Before a real-money launch, involve a parent/guardian and qualified legal/payment professionals. Use an authorised payment provider, server-verified callbacks, idempotency, audit logs, and carefully reviewed database permissions. Never put secret provider keys or Supabase service-role keys in browser code.
