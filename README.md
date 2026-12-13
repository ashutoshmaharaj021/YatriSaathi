# YatriSaathi — Himachal & Uttarakhand Tours & Travel

**YatriSaathi** is a responsive web application built for a Himachal Pradesh–based tour and travel business offering curated tour packages, custom trip planning, and itinerary inquiries across **Himachal Pradesh** and **Uttarakhand** for Indian travelers.

The frontend is built with **React**, **Vite**, and **Tailwind CSS v4**, paired with a **Supabase** PostgreSQL backend that securely stores all tour package inquiries, custom itinerary requests, and contact messages.

---

## Key Features

- **Responsive Across All Devices**: Mobile-first, tablet-optimized, and desktop layouts with a rounded full-bleed scenic hero, floating glassmorphic navigation bar, mobile drawer menu, and interactive hero spotlight switcher.
- **Destinations Explorer (`#destinations`)**:
  - Interactive region tabs (**All Locations**, **Himachal Pradesh**, **Uttarakhand**).
  - Covers 8 mountain regions including Manali & Solang Valley, Spiti Valley & Chandratal, Shimla/Kufri/Mashobra, Dharamshala & McLeodGanj, Kedarnath & Badrinath, Rishikesh/Haridwar/Mussoorie, Nainital & Jim Corbett, and Auli/Chopta/Valley of Flowers.
  - Clicking any destination card automatically filters the packages catalog below.
- **Curated Packages & Itinerary Viewer (`#packages`)**:
  - Search by destination or keyword, filter by state and travel style (*Adventure & Trek*, *Spiritual & Yatra*, *Honeymoon*, *Family & Leisure*, *Backpacker & Road Trip*), and sort by popularity, price (`₹` INR), or duration.
  - Interactive **Package Detail Modal** featuring expandable day-by-day itineraries, inclusions vs. exclusions, pickup hubs (*New Delhi*, *Chandigarh*, *Haridwar*, *Dehradun*), and a live group price estimator across **Comfort Standard**, **Deluxe Himalayan**, and **Boutique Heritage** tiers.
- **2-Step Tour Inquiry Flow & My Trips Drawer**:
  - Visitors can select their package, pickup city, travel date, group size (adults & children), and comfort tier, then submit their contact details via **Send Inquiry**.
  - Generates an inquiry reference ID (`YS-YYYY-XXXX`), saves the record to Supabase, and keeps a local summary accessible in the **My Trip Inquiries** slide-over drawer.
- **Custom Trip Planner, Seasonal Guide & Contact Desk (`#contact`)**:
  - Quick WhatsApp quote estimator for bespoke family, honeymoon, Yatra, or group routes.
  - Seasonal Himalayan weather guide (*Summer*, *Monsoon*, *Autumn*, *Winter Snow*), traveler reviews, and a footer inquiry form with Shimla HQ, Manali, and Dehradun office details.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Icons | Lucide React |
| Backend & Database | Supabase (PostgreSQL + Data API + Row Level Security) |
| Client SDK | `@supabase/supabase-js` |

---

## Project Structure

```text
├── public/
│   └── images/                   # Local Himalayan & Uttarakhand destination photography
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Floating glassmorphic navbar + mobile menu drawer
│   │   ├── Hero.jsx              # Full-bleed hero with spotlight card & trust badge
│   │   ├── DestinationsSection.jsx
│   │   ├── PackagesSection.jsx   # Search, filters, sorting & package cards
│   │   ├── PackageDetailModal.jsx# Day-by-day itinerary & live price calculator
│   │   ├── BookingModal.jsx      # 2-step "Send Inquiry" wizard
│   │   ├── MyBookingsDrawer.jsx  # Saved trip inquiries slide-over drawer
│   │   ├── TrustAndPlanSection.jsx # Custom trip planner, seasons & testimonials
│   │   └── ContactFooter.jsx     # Offices, links & general inquiry form
│   ├── data/
│   │   └── toursData.js          # Sample destinations, packages, tiers & INR formatter
│   ├── lib/
│   │   ├── supabaseClient.js     # Supabase client initialization
│   │   └── inquiriesService.js   # Insert helpers for Supabase tables
│   ├── App.jsx                   # Top-level state, filters & modal orchestration
│   ├── index.css                 # Tailwind v4 entry & custom styles
│   └── main.jsx
├── .env.example                  # Required environment variable template
├── index.html
├── package.json
└── vite.config.js
```

---

## Supabase Backend & Security

All website forms persist directly to PostgreSQL tables in Supabase (`ap-south-1` Mumbai region) with **Row Level Security (RLS)** enabled:

| Table | Purpose | Public Access (`anon`) |
| --- | --- | --- |
| `public.tour_inquiries` | Package inquiry details, dates, group size, tier & traveler contact info | `INSERT` only (with validation checks) |
| `public.custom_trip_requests` | Custom itinerary planner leads (region, style, duration, WhatsApp number) | `INSERT` only |
| `public.contact_messages` | General contact & callback inquiries from the footer | `INSERT` only |

Public visitors can submit inquiries, while reading, updating, or deleting customer records is restricted to authenticated project admins inside the Supabase Dashboard (preventing public exposure of traveler PII).

---

## Getting Started

### 1. Prerequisites
- **Node.js** v18+ (tested with Node v22) and **npm**
- A **Supabase** project with the inquiry tables configured

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your Supabase project credentials:
```bash
cp .env.example .env.local
```

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

### 4. Run Locally
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## Deployment Notes

When deploying to **Vercel**, **Netlify**, or any static host:
- Build command: `npm run build`
- Output directory: `dist`
- Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in your hosting provider's Environment Variables settings (never commit `.env.local` to version control).
