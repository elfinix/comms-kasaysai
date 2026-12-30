<div align="center">
  <img src="app/public/kasaysai-logo.png" alt="KASAYSAI Logo" width="110" />
  <h1>KASAYSAI</h1>
  <p>
    <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
    <img src="https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
    <img src="https://img.shields.io/badge/Gemini_3.5_Flash--Lite-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Google Gemini" />
    <img src="https://img.shields.io/badge/Groq-F55036?style=for-the-badge&logo=lightning&logoColor=white" alt="Groq" />
    <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  </p>
</div>

An interactive, bilingual (**English / Filipino**), gamified **Grade 8 _Araling Panlipunan_** web platform featuring 360° panoramic explorations, an animated 3D AI companion (**KAI**), four bespoke chapter quizzes, a 12-achievement engine, **Supabase** persistence and authentication, PDF reporting, and dedicated **Student** and **Instructor** portals.

---

## Curriculum Progression

Chapters unlock sequentially as each lesson and quiz is completed:

| Order | Chapter                                                   | Era                    | Format                                            |
| ----- | --------------------------------------------------------- | ---------------------- | ------------------------------------------------- |
| `00`  | **Preface: A Civil Introduction** (`Setting the Context`) | c. 8000 BCE – 3000 BCE | Interactive lesson + chip easter eggs _(no quiz)_ |
| `01`  | **Marvels in Mesopotamia**                                | c. 4000 BCE – 539 BCE  | Lesson + Clay Tablet quiz                         |
| `02`  | **Revolutionary Indus Valley**                            | c. 2600 BCE – 1900 BCE | Lesson + Conduit rotation puzzle quiz             |
| `03`  | **Across Ancient China**                                  | c. 2070 BCE – 220 CE   | Lesson + Scroll stamp quiz                        |
| `04`  | **Ancient Egypt and Beyond**                              | c. 3100 BCE – 30 BCE   | Lesson + 3D Nile Voyage + Pyramid quiz            |

---

## Key Features

### Landing & Authentication

- **3D Civilizations Astrolabe** (Three.js) with drag-to-orbit, raycasted civilization nodes, projected 2D hotspots, and synchronized reveal with auth session checks.
- **Role-based authentication** backed by **Supabase Auth** (`public.users`):
  - **Student:** 12-digit DepEd **LRN** (`/login/student`, `/register`)
  - **Instructor:** **Instructor ID** + Role Access Code gate (`/login/instructor`, `/register/instructor`)
- Session restoration keeps signed-in users on their current route on refresh; `/` always renders the landing page with **`Continue`** CTAs when authenticated.

### Student Portal

- **Dashboard:** Chapter progress banner (with celebratory 100% completion state), KPI cards, Recharts visualizations, and mouse-reactive **3D KAI** companion.
- **Learning:** SME-aligned bilingual lesson content, 360° panoramic viewer slots (with historical reconstruction disclaimer & exploration guide), and interactive **KAI Reflection Journal** (Markdown feedback, 3D reaction moods, 50-char minimum, **1 attempt per lesson**).
- **Exclusive Quizzes:** Four custom civilization-themed quiz experiences with exit guards and no retakes.
- **History, Awards & Profile:** Completed lesson logs & journal viewer, 12 lesson-ordered achievements, **3D KAI** profile banner, morphing **EN / FIL** toggle preference (`Pill` / `Icon`), and **PDF Progress Report** export.

### Instructor Portal

- **Dashboard & Students:** Cohort KPIs, searchable/sortable student directory with **Completed / Pending / Unopened** tracking, and detailed student modals.
- **Lessons & Answer Key:** Read-only presentation preview of all 5 chapters plus a dedicated **Quiz Answer Key** modal (20 items across 4 quizzes).
- **Results & Reports:** Chapter mastery vs. turnout chart, performance tiers, gender cohort summary, **most incorrectly answered question per quiz**, **Students Needing Follow-Up** (`4/4` quizzes completed and `< 75%` aggregate), and **PDF Cohort Report** export archived to Supabase Storage.

### AI Feedback Chain

KAI's Reflection Journal uses a 3-tier, Grade-8-friendly fallback pipeline returning structured JSON (`{ feedback, reaction }`):

1. **Google AI** — `gemini-3.5-flash-lite`
2. **Groq** — `qwen/qwen3.8-27b` (`src/services/api/groqService.ts`)
3. **Smart Hardcoded Fallback** (offline-safe)

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router v7
- **3D & Motion:** Three.js, Anime.js v4, Lenis
- **Data Viz & Rendering:** Recharts, `react-markdown`, `jspdf`, `jspdf-autotable`
- **Backend & Storage:** Supabase (`@supabase/supabase-js` — Auth, PostgreSQL with RLS, private `reports` Storage bucket)
- **AI Providers:** Google Generative AI (Gemini 3.5 Flash-Lite) & Groq (`qwen/qwen3.8-27b`)
- **Deployment:** Vercel (`app/vercel.json`)

---

## Getting Started

All application source code lives inside `app/`.

```bash
cd app
npm install
```

### Environment Variables

Create `app/.env` with your configuration:

```env
# Supabase (browser-safe Publishable Key only)
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=

# AI Reflection Feedback
VITE_GOOGLE_API_KEY=
VITE_GOOGLE_AI_MODEL=gemini-3.5-flash-lite
VITE_GROQ_API_KEY=

# Instructor Registration Gate
VITE_INSTRUCTOR_ACCESS_CODE=
```

> **Security note:** Never prefix `SUPABASE_SECRET_KEY` with `VITE_` or add it to Vercel frontend environment variables.

### Scripts

Run from inside `app/`:

| Command             | Description                                           |
| ------------------- | ----------------------------------------------------- |
| `npm run dev`       | Start the Vite dev server (`http://localhost:5173`)   |
| `npm run typecheck` | Run TypeScript type checking (`tsc -b --noEmit`)      |
| `npm run build`     | Type-check and build production bundle to `app/dist/` |
| `npm run preview`   | Preview the production build locally                  |

---

## Database Setup (`app/src/sql/`)

Run the SQL scripts in order inside the **Supabase SQL Editor**:

1. `20261230115000_init_kasaysai_schema.sql` — Creates all 8 tables (`users`, `achievements`, `lesson_progress`, `quiz_attempts`, `quiz_answers`, `kai_reflections`, `student_achievements`, `generated_reports`), RLS policies, and the private `reports` Storage bucket.
2. `20261230125500_grant_public_table_privileges.sql` — Grants API role privileges while keeping RLS enforced.
3. `reset_data.sql` _(optional)_ — Clears all gameplay/test records and extra users while preserving the 12 achievements and the 2 seeded demo accounts.

---

## Demo Accounts

Login pages include a collapsible **Quick-Fill Demo Accounts** helper (password: **`password123`**):

| Role           | Name              | Identifier         |
| -------------- | ----------------- | ------------------ |
| **Student**    | Mateo Dela Cruz   | LRN `109876543210` |
| **Instructor** | Prof. Elena Reyes | ID `INST-2026-001` |

---

## Deployment (Vercel)

1. Import the repository in **Vercel** and set **Root Directory** to `app`.
2. Add the `VITE_*` environment variables listed above (exclude `SUPABASE_SECRET_KEY`).
3. vercel.json automatically handles the Vite build, SPA route rewrites, asset caching, and security headers.

---

## Project Structure

```
comms-kasaysai/
├── app/
│   ├── vercel.json                  # Vercel SPA rewrites, caching, & headers
│   ├── public/                      # Static assets & brand favicon
│   └── src/
│       ├── components/              # Brand, common, layout, lesson, quiz, & 3D (KAI, Nile, Astrolabe)
│       ├── context/                 # Auth, Data, Language (EN/FIL), & Preferences
│       ├── hooks/                   # Lenis, Anime entrance, & quiz guards
│       ├── pages/
│       │   ├── landing/             # Hero, About, Chapters, Meet KAI, Team, CTA, Footer
│       │   ├── auth/                # Student & Instructor Login / Registration
│       │   ├── student/             # Dashboard, Learning (+ 4 exclusive quizzes), History, Awards, Profile
│       │   └── instructor/          # Dashboard, Students, Lessons + Answer Key, Results, Reports, Profile
│       ├── services/
│       │   ├── api/                 # googleAiService.ts & groqService.ts
│       │   ├── supabase/            # Modular client, mappers, auth, progress, & reports APIs
│       │   ├── lessons/             # SME-aligned EN/FIL lesson content
│       │   └── ...                  # Types, quizzes, i18n, achievements, PDF export
│       ├── sql/                     # Schema, grants, & reset SQL scripts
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
