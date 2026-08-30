# TallyDesk

Invoices and project tracking for small teams — a full-stack Next.js demo app used to exercise [Trevo](https://trevosdk.com).

Server-side decisions live in `lib/plans.ts` (trial length, seat limits, per-seat pricing, the free plan's monthly invoice cap) and `lib/invoices.ts` (net terms, late-fee rule). API routes enforce them: `/api/signup` starts a trial and records `trial_started` server-side; `/api/invoices` enforces the free-plan invoice gate and records `invoice_created`.

Env: `NEXT_PUBLIC_TREVO_API_KEY` (browser), `TREVO_SECRET_KEY` (server).
