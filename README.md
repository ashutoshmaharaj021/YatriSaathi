# YatriSaathi — Himachal & Uttarakhand Tours & Travel

A responsive React + Vite + Tailwind CSS v4 website for **YatriSaathi**, offering curated tour packages, custom itinerary planning, and inquiry capture across **Himachal Pradesh** and **Uttarakhand**, backed by **Supabase**.

## Features
- **Responsive Design**: Mobile, tablet, and desktop optimized layout with floating glassmorphic navigation and interactive hero spotlight.
- **Destinations Explorer**: Filter popular destinations across Himachal Pradesh (Manali, Spiti, Shimla, Dharamshala) and Uttarakhand (Kedarnath, Rishikesh, Nainital, Auli).
- **Packages & Itinerary Viewer**: Search, filter by state/category, sort by price or duration, calculate estimated group pricing across Comfort/Deluxe/Heritage tiers, and view expandable day-by-day itineraries.
- **Supabase Backend Integration**:
  - `public.tour_inquiries` — Tour package inquiries from the booking modal
  - `public.custom_trip_requests` — Custom itinerary requests
  - `public.contact_messages` — Footer contact messages
  - Protected with Row Level Security (RLS) for least-privilege public inserts.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` from `.env.example` and set your Supabase project credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
   ```

3. Start the dev server:
   ```bash
   npm run dev
   ```
