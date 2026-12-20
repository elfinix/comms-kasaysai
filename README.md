# KASAYSAI

An interactive, bilingual (**English / Filipino**), gamified **Grade 8 _Araling Panlipunan_** learning platform featuring 360° panoramic scenes, an interactive 3D AI history companion (**KAI**), civilization-themed quizzes, a 12-achievement engine, and dedicated **Student** and **Instructor** portals.

> **Current Status:** Interactive frontend prototype with pure in-memory React state seeded from `mockdata.ts` (refreshing resets runtime changes). All service calls are structured for future **Supabase** integration. Official lesson narratives, Pano.cool URLs, and SME quiz banks are structured as pluggable placeholders ready to swap in.

---

## Curriculum Progression

Lessons unlock sequentially once the preceding chapter is completed:

1. **A Civil Introduction** (`introduction`) — _Explicit completion button unlocks Mesopotamia (no quiz)_
2. **Marvels in Mesopotamia** (`mesopotamia`)
3. **Revolutionary Indus Valley** (`indus-valley`)
4. **Across Ancient China** (`ancient-china`)
5. **Ancient Egypt and Beyond** (`ancient-egypt`)

---

## Key Features

- **Landing Experience**
  - Interactive 3D **Civilizations Astrolabe** (Three.js) with drag-to-orbit, raycast orbs, projected 2D hotspot callouts, and smooth card transitions.
  - Bilingual typewriter hero title, cursor bubble trail, and playful 3D **KAI** peeks.
  - Interactive **Chapters Timeline**, **Meet KAI** 3D showcase (hover/click moods & wave), **The Trailblazers** team cards with liquid wave inversion hover, and espresso-accented CTA & footer.
- **Separated Authentication**
  - **Student Registration** (`/register`, `/register/student`) & **Student Sign In** (`/login/student`) using 12-digit DepEd **Student LRN**.
  - **Instructor Registration** (`/register/instructor`) & **Instructor Sign In** (`/login/instructor`) isolated on dedicated routes with `Instructor ID`.
  - Custom inline bilingual validation callouts, password visibility toggles, and collapsible Quick-Fill Demo Accounts.
- **Student Panel**
  - Collapsible espresso sidebar (with floating edge toggle) on Desktop and bottom navigation bar on Mobile.
  - **Dashboard** with distinct per-chapter SVG civilization scenery, live progress bar, upgraded metric cards, Recharts visualizations, and an interactive mouse-following **3D KAI** encouragement card.
  - **Learning** chapters with localized 360° panoramic viewer slots (interactive fallback included) and optional **KAI Reflection** box (50-character minimum, Groq AI with visibly labeled **Smart-Feedback Fallback**).
  - **Quizzes** (pluggable per-chapter modules, exit confirmation guard, **no retakes** — revisiting redirects to Results).
  - **History**, **Awards** (12 achievements), and **Profile** (View/Layout preferences, PDF Progress Report export, RA 10173 & AI Privacy Policy).
- **Instructor Panel**
  - Cohort **Dashboard**, **Students** directory & detail modal, read-only **Lessons** preview across all 5 chapters, **Results**, **Demographic Reports** (Gender, Quiz Tiers, Completion Cohorts, KAI Reflection Participation) with **PDF export**, and **Profile**.
- **Design System (60-30-10)**
  - **60% Warm Cream** (`#F8EDE5`, `#FDF9F6`, `#FFFFFF`)
  - **30% Terracotta & Espresso** (`#8C5C47`, `#4C2C17`, `#2A160B`–`#5B3521`)
  - **10% Deep Teal** (`#016180`, support `#4A8CB0`)
  - **Micro-Highlight:** Golden Ochre (`#E3B261` / `#B8823A`)
  - Fonts: `Fraunces` (display), `Plus Jakarta Sans` (body), `JetBrains Mono` (LRN/IDs/data).

---

## Tech Stack

- **Framework:** React 19, TypeScript ~5.7, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React
- **3D & Motion:** Three.js 0.176, Anime.js v4, Lenis
- **Charts & Exports:** Recharts, `jspdf`, `jspdf-autotable`
- **Routing:** React Router v7
- **AI (Optional):** Groq API (`VITE_GROQ_API_KEY`) with automatic offline Smart-Feedback fallback

---

## Getting Started

All application files live inside `app/`:

```bash
cd app
npm install
```

### Environment Variables

Copy `app/.env.example` to `app/.env` and optionally configure your keys:

```env
# Groq AI API (leave empty to automatically use labeled Smart Fallback Feedback)
VITE_GROQ_API_KEY=
VITE_GROQ_MODEL=llama-3.3-70b-versatile

# Supabase (prepared for database integration)
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=

# Instructor Registration Gate (required to create instructor accounts)
VITE_INSTRUCTOR_ACCESS_CODE=
```

### Scripts

Run from inside `app/`:

| Command             | Description                                           |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server (`http://localhost:5173`)   |
| `npm run typecheck` | Run TypeScript type checking (`tsc -b --noEmit`)      |
| `npm run build`     | Type-check and build production bundle to `app/dist/` |
| `npm run preview`   | Preview the production build locally                  |

---

## Demo Accounts

Login pages include a collapsible **Quick-Fill Demo Accounts** helper. All pre-seeded accounts use password **`password123`**:

- **Fresh Student (0% progress — test unlocking from scratch):** `109876543210`
- **Mastery Student (100% / 12 awards):** `109876543211`
- **Instructor:** `INST-2026-001` or `INST-2026-002`

_(Password reset normalization rule: `lowercase(lastName without spaces) + last 4 digits of LRN`.)_

---

## Project Structure

```
comms-kasaysai/
├── app/
│   ├── public/
│   │   └── favicon.svg              # Espresso Sun-Astrolabe "K" brand mark
│   └── src/
│       ├── components/              # Shared brand, common, layout, lesson, quiz, & 3D components
│       ├── context/                 # Auth, Data, Language (EN/FIL), & Preferences contexts
│       ├── hooks/                   # Lenis, Anime entrance, & quiz exit guard hooks
│       ├── pages/
│       │   ├── landing/             # Hero, About, Chapters, Meet KAI, Team, CTA, Footer
│       │   ├── auth/                # Student & Instructor Login + separated Registration
│       │   ├── student/             # Dashboard, Learning (+ 5 chapters & quizzes), History, Awards, Profile
│       │   └── instructor/          # Dashboard, Students, Lessons (read-only), Results, Reports, Profile
│       ├── services/                # Types, lessons, quizzes, mockdata, i18n, achievements, PDF, API
│       └── styles/                  # Theme tokens & custom animations
└── README.md
```

---

## Team

- **Gabriel M. Cayanan** — Project Contributor
- **Micco Jay P. Cortez** — Project Contributor
- **Nina Marie T. Manansala** — Project Contributor
- **Clarence P. Romance** — Project Contributor
- [**@elfinix**](https://github.com/elfinix) — Solutions Engineer
