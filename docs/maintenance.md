# Maintenance Guide

## Architecture Overview

### Frontend

- Stack: React + Vite + TailwindCSS
- Key concerns:
  - theme system
  - i18n
  - feed and interaction state
  - authenticated shell experience

Important folders:

- `client/src/pages`: page-level screens
- `client/src/components`: reusable UI and feature components
- `client/src/state`: context providers for user, theme, notifications, feed
- `client/src/services`: API clients and data requests
- `client/src/i18n`: translation resources
- `client/src/styles`: global design tokens and theme styling

### Backend

- Stack: Node.js + Express + MongoDB + JWT
- Layering:
  - `routes`: API surface
  - `controllers`: request handling
  - `models`: MongoDB schemas
  - `middleware`: auth, upload, error handling
  - `utils`: helper logic, realtime, recommendation helpers
  - `config`: env loading and database setup

Important folders:

- `server/src/controllers`
- `server/src/models`
- `server/src/routes`
- `server/src/middleware`
- `server/src/config`

## Highest-Risk Areas To Maintain

### 1. Media uploads

Current state:

- uploads are stored on the local filesystem under `server/src/uploads`

Risk:

- many free deployment platforms use ephemeral disks
- uploaded media may disappear after restart or redeploy

Recommended future upgrade:

- move uploads to Cloudinary, AWS S3, Cloudflare R2, or similar

### 2. Theme and i18n consistency

Current state:

- theme styling is centralized in `client/src/styles/index.css`
- translations are distributed in locale JSON files plus a few page-level fallbacks

Risk:

- new features can easily ship with untranslated strings
- theme variants can drift if components bypass shared tokens

Recommended practice:

- always add new copy to locale files
- always use shared CSS variables and reusable UI components

### 3. Realtime notifications

Current state:

- realtime stream uses SSE

Risk:

- SSE needs healthy reconnect logic and correct auth token handling
- hosting proxies can affect long-lived connections

Recommended practice:

- keep polling fallback in place
- monitor reconnect behavior after deployment

### 4. Authorization and moderation

Current state:

- admin and user features coexist in one codebase

Risk:

- new routes may accidentally skip `protect` or `adminOnly`

Recommended practice:

- review every new route for access control before release

## Release Checklist

Before each release:

1. Run frontend build
2. Run backend check
3. Verify `/api/health`
4. Verify login, create post, upload, comments, notifications
5. Verify one admin flow

Commands:

```bash
npm --prefix client run build
npm --prefix server run check
```

## Suggested Next Backend Improvements

- add automated API tests
- add request logging
- add input validation layer for all write routes
- move uploads to object storage
- add rate limiting for auth and comment endpoints
- add backup/export plan for MongoDB
