# Harshita Birthday — Cinematic Love Letter (Full‑Stack)

A premium, cinematic, romantic birthday website gift for **Harshita Kohli** (nickname **Harshuu**).

## What’s inside
- Secure login (JWT + bcrypt)
- Cinematic post-login landing (fade to black → reveal)
- Romantic hero with photo zoom + glow + ambient “soft music” button (WebAudio)
- Floating hearts/lights background particles
- “8 Years Together” timeline with hover glow + scroll reveal
- Heartfelt apology section
- Confetti on successful login
- Responsive, polished UI (Tailwind + Framer Motion)

## Project structure
```
harshita-birthday/
  frontend/   (React + Vite)
  backend/    (Node + Express)
```

## Prereqs
- Node.js 18+ recommended

## Setup (local dev)
### 1) Backend
Open a terminal in `harshita-birthday/backend`:
```bash
npm install
```

Create the initial login user (writes a bcrypt hash into `users.json`):
```bash
node setup.js
```

Set environment variables (PowerShell examples):
```powershell
$env:JWT_SECRET="a-long-random-secret"
$env:PORT="5000"
```

Run the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`.

### 2) Frontend
Open a terminal in `harshita-birthday/frontend`:
```bash
npm install
npm run dev
```

Frontend will run on `http://localhost:5173`.

If you deploy or change ports, set:
```powershell
$env:VITE_API_URL="http://localhost:5000"
```

## Replace the photo
Put your real photo here (required by the UI):
- `harshita-birthday/frontend/public/girlfriend.jpg`

If you don’t replace it, the app will fall back to a built-in placeholder (so it still runs).

## Deployment
### Option 1: Vercel (Recommended - Free & Easy)
1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```
   - Follow the prompts to link your account and select the project
   - Vercel will automatically detect the frontend and deploy it
   - Your site will be live at a URL like `https://your-project.vercel.app`

3. **Environment Variables** (set in Vercel dashboard):
   - `VITE_API_URL`: Your backend API URL (see backend deployment below)

### Backend Deployment (Railway - Free)
1. **Install Railway CLI**:
   ```bash
   npm install -g @railway/cli
   ```

2. **Deploy Backend**:
   ```bash
   cd backend
   railway login
   railway init
   railway up
   ```

3. **Set Environment Variables** in Railway dashboard:
   - `JWT_SECRET`: A long random secret string
   - `PORT`: 5000 (or Railway's assigned port)

4. **Update Frontend**: Set `VITE_API_URL` to your Railway backend URL

### Option 2: Netlify
1. **Build the frontend**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy to Netlify**:
   - Drag the `dist` folder to [netlify.com](https://netlify.com)
   - Set environment variable: `VITE_API_URL=your-backend-url`

## API
- `POST /api/login` → `{ token, user }`
- `GET /api/me` → `{ user }` (requires `Authorization: Bearer <token>`)

## Extra ideas to make it even more special
- Add a hidden “Easter egg” unlock (a shared memory answer reveals a secret note).
- Add a Polaroid photo wall with captions and drag/tilt.
- Add a short voice note: drop `public/voice.mp3` and add a “Play my message” button.
- Add a “Reasons I love you” shuffle deck (one card per reason).

