# Deployment Guide

This app is split into two separately deployed services:

| Part     | Platform | Folder   |
|----------|----------|----------|
| Frontend | Vercel   | /client  |
| Backend  | Render   | /server  |

---

## Prerequisites

1. A [MongoDB Atlas](https://cloud.mongodb.com) free cluster with a database user and network access set to `0.0.0.0/0` (allow from anywhere).
2. Accounts on [Vercel](https://vercel.com) and [Render](https://render.com).
3. Your code pushed to a GitHub repository.

---

## 1 — Deploy the Backend on Render

1. Go to [render.com](https://render.com) → **New** → **Web Service**.
2. Connect your GitHub repository and select the repo.
3. Configure the service:
   - **Name:** `job-tracker-api` (or anything you like)
   - **Root Directory:** `server`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
4. Under **Environment Variables**, add:

   | Key          | Value                                  |
   |--------------|----------------------------------------|
   | `MONGO_URI`  | Your Atlas connection string           |
   | `JWT_SECRET` | A long, random secret (64+ chars)      |
   | `PORT`       | `10000` (Render's default; or leave blank) |
   | `CLIENT_URL` | Your Vercel frontend URL (add after step 2) |

5. Click **Create Web Service**. Render builds and deploys automatically.
6. Copy the service URL — it looks like `https://job-tracker-api.onrender.com`.

> **Free tier note:** Render spins down idle free services after 15 minutes of inactivity. The first request after a sleep takes ~30 seconds to warm up.

---

## 2 — Deploy the Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**.
2. Import your GitHub repository.
3. Configure the project:
   - **Framework Preset:** Vite
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Under **Environment Variables**, add:

   | Key            | Value                                        |
   |----------------|----------------------------------------------|
   | `VITE_API_URL` | Your Render backend URL (from step 1 above)  |

5. Click **Deploy**.
6. Vercel gives you a URL like `https://job-tracker.vercel.app`.

---

## 3 — Finish wiring the two together

1. Copy your Vercel URL.
2. In Render → your web service → **Environment** → update `CLIENT_URL` to the Vercel URL.
3. Render will redeploy automatically (or click **Manual Deploy**).

---

## Local Development

### Backend
```bash
cd server
cp .env.example .env      # fill in MONGO_URI and JWT_SECRET
npm install
npm run dev               # starts on http://localhost:5000
```

### Frontend
```bash
cd client
npm install
npm run dev               # starts on http://localhost:5173
```

Vite proxies `/api` requests to `http://localhost:5000` automatically (configured in `vite.config.js`), so no `VITE_API_URL` is needed locally.

---

## Generate a secure JWT_SECRET

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```
