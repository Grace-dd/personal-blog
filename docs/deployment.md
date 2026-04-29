# Deployment Guide

## Recommended Free Stack

- Frontend: Vercel
- Backend API: Render Web Service
- Database: MongoDB Atlas free tier

This split is practical because:

- Vercel is excellent for Vite/React static frontend hosting
- Render handles long-running Express services more naturally than static hosts
- MongoDB Atlas gives you a managed free MongoDB cluster

## Environment Variables

### Backend (`server`)

Required:

- `NODE_ENV=production`
- `PORT=10000`
- `MONGODB_URI=<your atlas connection string>`
- `JWT_SECRET=<long random secret>`
- `CLIENT_URL=https://your-frontend-domain.vercel.app`

Notes:

- `CLIENT_URL` can contain multiple comma-separated origins if needed
- Example:
  `CLIENT_URL=https://your-frontend-domain.vercel.app,https://www.your-custom-domain.com`

### Frontend (`client`)

Required:

- `VITE_API_BASE_URL=https://your-render-service.onrender.com/api`

## Deployment Order

1. Create MongoDB Atlas cluster and whitelist your access
2. Deploy backend to Render
3. Copy backend public URL
4. Deploy frontend to Vercel with `VITE_API_BASE_URL`
5. Update backend `CLIENT_URL` to the Vercel domain
6. Redeploy backend once if the frontend URL changed

## Health Check

Backend health endpoint:

- `GET /api/health`

Expected healthy payload:

```json
{
  "success": true,
  "message": "Server is running",
  "data": {
    "uptime": 123,
    "environment": "production",
    "database": "connected",
    "timestamp": "2026-04-29T00:00:00.000Z"
  }
}
```

## Pre-Deployment Checklist

- Frontend build passes: `npm --prefix client run build`
- Backend app loads: `npm --prefix server run check`
- `JWT_SECRET` is long and unique
- MongoDB Atlas user and IP access are configured
- Frontend `VITE_API_BASE_URL` points to deployed backend
- Backend `CLIENT_URL` points to deployed frontend

## Common Production Issues

### CORS blocked

Cause:
- Backend `CLIENT_URL` does not match the real frontend origin

Fix:
- Update `CLIENT_URL` on Render and redeploy

### Login works locally but not in production

Cause:
- Frontend still points to localhost API

Fix:
- Update `VITE_API_BASE_URL`

### Backend health endpoint returns `database: disconnected`

Cause:
- Bad MongoDB URI or Atlas network access not configured

Fix:
- Recheck Atlas connection string
- Add `0.0.0.0/0` temporarily in Atlas Network Access for testing

### Uploads disappear after restart on free hosts

Cause:
- Local filesystem uploads are ephemeral on many free platforms

Fix:
- Short term: accept that uploads are temporary for demo usage
- Long term: move media storage to Cloudinary, S3, R2, or similar
