# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Framework and runtime context
- This app uses `next@16.2.1` with the App Router (`src/app`), React 19, and server route handlers for backend logic.
- Treat Next.js behavior as version-sensitive. Before changing framework-level patterns, check local Next docs in `node_modules/next/dist/docs/` and heed deprecations.
- Path alias `@/*` maps to `src/*` (`jsconfig.json`).

## Common commands
- Install dependencies:
  - `npm install`
- Start local development server:
  - `npm run dev`
- Production build:
  - `npm run build`
- Run production server:
  - `npm run start`
- Lint:
  - `npm run lint`
- Lint a specific file:
  - `npx eslint src/app/scan/page.js`

## Testing status
- There is currently no test runner or test script configured in `package.json`, and no test files are present.
- A single-test command is therefore not available yet. Add a test framework first, then document the exact single-test invocation here.

## Required environment variables
- `GEMINI_API_KEY` (server-side; used by `src/lib/gemini.js` for `/api/analyze` and `/api/insights`)
- `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (client-side Supabase auth in `src/lib/supabase.js`)

## High-level architecture
### Application shape
- UI is an App Router SPA-like flow with client components for pages and Zustand for persisted client state.
- Main route sequence:
  - `/` splash and redirect logic (`src/app/page.js`)
  - `/onboarding` captures profile and computes targets (`src/app/onboarding/page.js`)
  - `/login` handles Supabase auth + guest mode (`src/app/login/page.js`)
  - `/dashboard`, `/scan`, `/history`, `/insights` are the primary logged-in surfaces.
- Navigation shell is component-driven (not a global layout navbar): `BottomNav` is rendered by individual pages and hidden on `/`, `/login`, `/onboarding`.

### State model and data lifecycle
- Global state lives in `src/store/useStore.js` with `zustand` + `persist` middleware (`stichy-storage` in localStorage).
- Persisted slices: user, profile, nutrition targets, onboarding completion, meals (without persisted image base64), and insights.
- Derived selectors/actions in store drive most screens:
  - `getDailyTotals()` for dashboard macro/calorie progress
  - `getMealHistory(days)` for insights analysis
  - meal mutation methods (`addMeal`, `updateMealItem`, `removeMeal`)
- Because state is local-first and persisted in browser storage, there is no app database write path for meals in current architecture.

### AI analysis pipeline
- Scan flow (`src/app/scan/page.js`) captures image + optional audio, then posts `FormData` to `/api/analyze`.
- Route handler `src/app/api/analyze/route.js` normalizes multipart/JSON payload and calls `analyzeFood(...)`.
- `src/lib/gemini.js` builds multimodal prompts and enforces structured JSON output from Gemini; this is the single source of nutrition extraction behavior.
- Insights flow (`src/app/insights/page.js`) collects 7-day meal history from store and posts JSON to `/api/insights`.
- Route handler `src/app/api/insights/route.js` validates inputs and calls `analyzeHealthInsights(...)` in `src/lib/gemini.js`.
- Insights are cached in Zustand with `insightsDate` and refreshed when stale.

### Nutrition and personalization logic
- Profile-to-target calculations are centralized in `src/lib/nutrition.js`:
  - Mifflin–St Jeor BMR
  - activity multiplier TDEE
  - goal-adjusted calories + macro split
- Onboarding writes profile fields and computes nutrition targets once at completion; downstream dashboards read from these targets.

### Styling and component conventions
- Styling is CSS Modules per page/component (`*.module.css`) plus global tokens/styles in `src/styles/globals.css`.
- Reusable UI primitives are in `src/components/ui` (e.g., `Card`, `Button`, `ProgressRing`, `MacroBar`).
- Domain constants (diet/activity/goals/colors) live in `src/lib/constants.js`; prefer reusing these over hardcoding option lists in pages.
