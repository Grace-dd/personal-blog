# Blog Platform

Full-stack blog platform with React, TailwindCSS, Node.js, Express, MongoDB, and JWT authentication.

## Project Structure

```text
client/  -> React + TailwindCSS frontend
server/  -> Express + MongoDB backend
```

## Quick Start

### 1. Configure environment variables

Copy the template files:

```bash
client/.env.example -> client/.env
server/.env.example -> server/.env
```

### 2. Install dependencies

```bash
npm --prefix client install
npm --prefix server install
```

### 3. Run the backend

```bash
npm --prefix server run dev
```

### 4. Run the frontend

```bash
npm --prefix client run dev
```

## Auth API

### Register

`POST /api/auth/register`

```json
{
  "username": "demoUser",
  "email": "demo@example.com",
  "password": "123456"
}
```

### Login

`POST /api/auth/login`

```json
{
  "email": "demo@example.com",
  "password": "123456"
}
```

### Current User

`GET /api/auth/me`

Header:

```text
Authorization: Bearer <token>
```

## Deployment

Recommended free deployment stack:

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

Detailed guide:

- `docs/deployment.md`

## Maintenance

Project maintenance notes:

- `docs/maintenance.md`
