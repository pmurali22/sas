# Architecture overview

## Goals

- keep the first release free and easy to launch
- support a modular tool architecture that can expand to 100+ utilities
- keep the codebase simple enough to migrate later to Supabase, serverless functions, and real AI providers

## Current structure

- Frontend: React + TypeScript + Vite
- Routing: React Router for landing, docs, dashboard, blog, and tool detail pages
- State: localStorage for auth persistence and tool usage history
- Content: static data-driven tool definitions and SEO content

## Future evolution

1. Move authentication and history to Supabase Auth + Postgres.
2. Add a serverless API for AI provider calls and usage metering.
3. Introduce a paid plan and usage-limited free tier with Stripe later.
4. Add analytics, monitoring, and a CDN-backed deployment pipeline.
