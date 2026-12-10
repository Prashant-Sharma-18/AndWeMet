# KindredVow — Thoughtful Matchmaking for Ages 30–55

**KindredVow** is a full-stack, mobile-first matchmaking platform built with **React 18**, **TypeScript**, **Vite**, and an **Express REST API**. Designed around trust, maturity, and mandatory verification, KindredVow connects verified adults aged 30–55 looking for meaningful companionship.

---

## What KindredVow Provides

### For Visitors & Prospective Members
- **Editorial Landing Experience (`/`)**: Platform overview, verified member statistics, mobile app showcase, video introduction modal, testimonial carousel, recently registered profiles, and relationship journal previews.
- **About Us (`/about`)**: The story behind KindredVow and why curated, data-informed matchmaking outperforms endless swiping for adults 30–55.
- **3-Step Matchmaking Survey (`/survey`)**: Validated multi-step onboarding survey capturing marital status, city, profession, age (30–55), partner preferences, deal-breakers, and trust feedback.
- **FAQ & Early-Bird Registration (`/faq`)**: Interactive FAQ accordion and conditional early-bird registration form (with dynamic fields for Divorced, Separated, Widow, and Widower statuses).
- **KindredVow Journal (`/blog`)**: Category-filterable articles on mature relationships, trust, and second chances, with an in-page article reader.
- **Membership Packages (`/packages`)**: Transparent **Explorer**, **Silver Connect**, **Gold Concierge**, and **Platinum Bespoke** tiers with Monthly/Annual billing toggle and checkout confirmation modal.
- **Contact Us (`/contact`)**: Member advisory and support inquiry form.
- **Bilingual Support (`EN` / `HI`)**: Instant English and Hindi UI switching from the navigation bar.

### For Registered Members (`/dashboard`)
- **Curated Matches (List & Mobile Deck Views)**:
  - Filter by **City**, **Marital Status**, and **Age Band (`30–39`, `40–55`)**.
  - **"Why You Matched"** compatibility insights on every profile.
  - **Multi-Photo Profile Galleries** with lightbox navigation.
  - **Voice Intro Prompts** with Play/Pause controls.
  - **Express Interest / Pass / Undo** and **Block & Report** safety actions.
- **Messaging & Guided Introductions**:
  - Real-time-style chat with **✓✓ Read** receipts and 1-click **Icebreaker Prompts**.
  - **In-App Video Intro Call** modal with live timer, mic mute, and camera toggle.
  - **Suggest Date** scheduler (Coffee Meetup, Video Date, Evening Park Walk).
  - **Trusted Contact Safety Check-In** with 1-tap **"I'm Safe ✓"** completion.
- **Profile, Privacy & Mandatory Verification**:
  - **Multi-Photo Gallery Uploader** (`FileReader` preview & management).
  - **Photo Blur** (blur match photos until mutual interest) and **Confidential Off-Directory Mode**.
  - Core values & deal-breakers editor and government ID verification submission.
- **Saved Activity**: Live log of all persisted Survey, Early-Bird, Influencer, Contact, and Newsletter submissions.

### For Influencer Partners (`/influencer` & `/influencer-portal`)
- **Program Overview & Application (`/influencer`)**: FAQ accordion and validated influencer application form.
- **Partner Portal (`/influencer-portal`)**: Track link clicks, signups, verified referrals, earnings (`₹`), copy unique referral links, and send personal invites.

### For Operations & Moderation (`/admin`)
- **Admin Console (`/admin`)**: Role-protected (`admin` role via HTTP-only JWT cookie) dashboard featuring platform KPIs, a **KYC Verification Queue** (`Approve` / `Reject`), and **Safety & Moderation Reports**.

---

## Mobile-First & PWA Experience
- **Fixed Mobile Bottom Tab Bar**: Thumb-reachable **Home**, **Matches**, **Survey**, **Journal**, and **Account** navigation on screens `<= 992px` with safe-area padding.
- **Responsive Megamenu**: 3-column **Discover** and **Resources** megamenus on desktop that collapse cleanly into the mobile drawer.
- **Bottom-Sheet Modals & Touch Targets**: Minimum `44px` tap targets, `16px` mobile form inputs (preventing iOS auto-zoom), and bottom-sheet modals on small screens.
- **Installable PWA**: Configured with `public/manifest.webmanifest` and `public/sw.js` for home-screen installation.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 18, TypeScript, Vite 5, React Router v6, Lucide Icons |
| **Styling** | Custom Editorial CSS (`Playfair Display` + `Plus Jakarta Sans`, Bordeaux & Champagne theme) |
| **Backend API** | Node.js + Express (`server/index.mjs`), HMAC-SHA256 HTTP-only JWT Cookies, `scrypt` password hashing, rate limiting |
| **Database** | JSON persistence (`server/data/db.json`) for local dev + PostgreSQL schema ready in `prisma/schema.prisma` |
| **Testing** | Vitest + React Testing Library + JSDOM |
| **Deployment** | SPA fallback configs for Vercel (`vercel.json`) and Netlify/Cloudflare (`public/_redirects`) |

---

## Getting Started

### 1. Install Dependencies
```powershell
npm install
```

### 2. Run Full-Stack Locally (Frontend + Express API)
```powershell
npm run dev:all
```
- **Frontend**: `http://localhost:5173`
- **Backend API**: `http://localhost:4000` (proxied automatically via `/api`)

*(You can also run `npm run dev` for frontend-only mode with automatic `localStorage` fallback.)*

### 3. Run Tests & Production Build
```powershell
npm test
npm run build
```

### 4. Environment Configuration
Copy `.env.example` to `.env` and configure `JWT_SECRET`, `DATABASE_URL` (for PostgreSQL/Prisma), and optional payment/OTP keys before deploying to production.

---

## Project Structure

```text
├── prisma/
│   └── schema.prisma          # PostgreSQL schema for production migration
├── public/
│   ├── img/                   # Brand assets, portraits, and editorial photography
│   ├── _redirects             # Netlify / Cloudflare SPA routing fallback
│   ├── manifest.webmanifest   # PWA manifest
│   └── sw.js                  # Service worker for offline shell
├── server/
│   └── index.mjs              # Express REST API with JWT cookies & RBAC
├── src/
│   ├── components/            # Navbar (Megamenu), MobileBottomNav, AuthModal, Footer, etc.
│   ├── context/               # AppContext (session hydration, language, toast)
│   ├── data/                  # Curated matches, blog posts, FAQs, packages
│   ├── pages/                 # Home, About, Survey, FAQ, Influencer, Blog, Packages, Portal, Admin
│   ├── services/              # API client & localStorage persistence
│   ├── styles/                # Editorial Bordeaux & Champagne stylesheet (awm.css)
│   └── test/                  # Vitest + React Testing Library suite
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```
