# ParkWise Nagpur — Smart Urban Parking Intelligence Platform

**Tagline:** Find parking. Reduce congestion. Move smarter.

A mobile-first civic-tech web application built for **Nagpur, Maharashtra, India** featuring separate Citizen (`/app`) and Municipal Admin (`/admin`) interfaces, interactive Leaflet + OpenStreetMap maps, explainable availability intelligence, citizen reporting, moderation workflows, analytics, and Supabase PostgreSQL schema with automatic persistent Demo Mode.

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router, Lucide Icons, Recharts
- **Maps:** Leaflet + OpenStreetMap tiles
- **Backend / DB:** Supabase (PostgreSQL + RLS) with automatic `localStorage` Demo Mode fallback

## Quick Start on Ubuntu

```bash
# 1. Install Node.js (v18+ or v20 LTS) if not installed
sudo apt update
sudo apt install -y nodejs npm unzip

# 2. Extract and enter the project folder
unzip parkwise-nagpur.zip
cd parkwise-nagpur

# 3. Install dependencies
npm install

# 4. (Optional) Configure Supabase
cp .env.example .env
# Edit .env with your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY

# 5. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.
- **Citizen App:** `http://localhost:5173/app`
- **Admin Dashboard:** `http://localhost:5173/admin`

## Demo Credentials
- **Citizen Account:** Sign in on `/app/account` with any email (or click **Quick Demo Citizen Login**).
- **Admin Account:** Use `/admin` directly in Demo Mode (or switch roles in the Account/Admin panel).

## Production Build
```bash
npm run build
npm run preview
```

## Supabase Setup
1. Create a project at [supabase.com](https://supabase.com).
2. Run `supabase/migrations/001_initial_schema.sql` in the SQL Editor.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env`.
4. Never expose the `service_role` key in frontend code.
