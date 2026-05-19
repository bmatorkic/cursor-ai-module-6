# Module 6

Single Vite + React 19 application that bundles **eight** small UI exercises.

---

## Quick start

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`). Use the **header navigation** or the **home page cards** to switch between demos.

| Script        | Purpose                          |
| ------------- | -------------------------------- |
| `npm run dev` | Development server with HMR      |
| `npm run build` | Typecheck + production bundle  |
| `npm run preview` | Serve the `dist` output locally |
| `npm run lint`  | ESLint on `src/**/*.ts(x)` and `e2e/**/*.ts`   |
| `npm run test:e2e` | Playwright: Exercise 5 & 6 suites (`e2e/`) |
| `npm run test:e2e:ui` | Playwright UI mode                     |

Run **`npm run build`**, **`npm run lint`**, and **`npm run test:e2e`** together before releases; all three are expected to pass on a clean checkout (after `npm install` and `npx playwright install chromium`).

---

## End-to-end tests

Playwright specs from the original **Exercise 5** (`e2e/product-search.spec.ts`) and **Exercise 6** (`e2e/registration.spec.ts`) are included. They assume the combined app routes:

- Product search UI lives at **`/exercise-5`** (including **`/exercise-5?simulateError=1`** for the error scenario).
- Registration UI lives at **`/exercise-6`**.

One-time browser install (after `npm install`):

```bash
npx playwright install chromium
```

Run tests (starts `npm run dev` automatically on port **5173** unless `CI` is set):

```bash
npm run test:e2e
```

Registration tests use **`@axe-core/playwright`** for the “no violations in `main`” check, matching the original Exercise 6 setup.

---

## What each exercise demonstrates

### Exercise 1 — Product cards

- **Focus:** Presentational component design, accessibility, and commerce-style layout.
- **Implementation:** `ProductCard` shows image, title, description, formatted price (`Intl.NumberFormat`), star rating (with `aria-label`), and primary CTA. Two sample products illustrate default and overridden props (e.g. currency).
- **Stack notes:** Originally Tailwind v3 + PostCSS; here it runs on **Tailwind v4** with only small utility tweaks where v4 renamed utilities (e.g. gradient class on the image overlay).

### Exercise 2 — Navbar and Vite/React landing

- **Focus:** Responsive navigation patterns and a marketing-style landing layout.
- **Implementation:** `Navbar` includes sticky header blur, desktop search, profile dropdown, mobile drawer with focus trap–style tab handling, and scroll-based surface styling. Below it, the classic Vite + React hero (logos, counter, documentation / social sections) uses SVG sprite icons from `public/icons.svg`.
- **Integration:** Global `#root` styles from the original app would have affected the whole combined shell. Those rules are **scoped under `.exercise-2-root`** and loaded only with this demo so other routes keep the shared layout.

### Exercise 3 — Account settings

- **Focus:** Complex forms, segmented navigation, and accessible custom controls.
- **Implementation:** `SettingsPanel` uses tabs (Profile, Notifications, Privacy, Appearance) with keyboard-friendly tablists, toggles implemented as `role="switch"`, text fields, selects, and appearance/theme behavior tied to `document.documentElement` / storage where the original did.
- **Stack notes:** Tailwind `dark:` utilities are driven by a **`dark` class on `<html>`** (see `applyDocumentTheme` in `SettingsPanel`). The standalone Exercise 3 app registers that in **`src/index.css`** via `@custom-variant dark (&:where(.dark, .dark *));`. The combined app’s **shared** `src/index.css` must include the same line; without it, Tailwind v4 defaults to **prefers-color-scheme** only, so the theme control appears to do nothing even though `SettingsPanel` code is unchanged.

### Exercise 4 — Analytics dashboard

- **Focus:** Data-dense UI: filters, KPIs, placeholders for charts, and a responsive table.
- **Implementation:** Seeded campaign rows, client-side filtering by date range, region, channel, and status; derived KPIs; dashed “chart area” placeholders; status pills; optional dark mode toggle with persistence key `analytics-dashboard-theme`.
- **Note:** This screen toggles the `dark` class on `<html>`, same mechanism as Exercise 7. Switching routes does not fully reset global theme state (same as many multi-page apps); prefer **Home** or refresh if colors look wrong after hopping between demos.

### Exercise 5 — Product search (E2E-oriented)

- **Focus:** Async loading, filtering, sorting, pagination, and explicit UI states for testing.
- **Implementation:** Simulated `fetch` with `AbortController`, query string flag `?simulateError=1` to force an error state, filters (search, category, min/max price), sort modes, page slice of six items, empty state, loading and error banners. **`data-testid` attributes are preserved** for Playwright; see **`e2e/product-search.spec.ts`**.
- **Integration:** Plain CSS from the original is **scoped under `.exercise-5-root`** so font and background colors do not override the whole app shell.

### Exercise 6 — Multi-step registration

- **Focus:** Multi-step flow, validation, and async submit UX.
- **Implementation:** Three steps (identity, password, terms) with per-step validation messages, back/next controls, simulated network on submit, and success state. The route wrapper adds **explicit light/dark text and field styles** so the form stays readable when another exercise has left the `dark` class on `<html>`.
- **TypeScript:** `React.FormEvent` was adjusted to `FormEvent` with a type-only import for compatibility with `verbatimModuleSyntax`.
- **Tests:** **`e2e/registration.spec.ts`** (including Axe checks) targets **`/exercise-6`**.

### Exercise 7 — Kanban board

- **Focus:** Task management UI: columns, priorities, due dates, assignees, and drag placeholders (within the original single-file board implementation).
- **Implementation:** Theme toggle with `localStorage` key `kanban-theme` and `dark` class on `<html>`. Board state lives in React state seeded with demo tasks.
- **Integration:** The route wrapper reproduces the original `App.tsx` theme `useEffect` so behavior matches the standalone exercise.

### Exercise 8 — Social feed

- **Focus:** Feed layout, composer, nested comments, reactions, infinite-scroll pattern.
- **Implementation:** `SocialFeed` composes `PostComposer`, `PostCard`, and `CommentThread`; uses `IntersectionObserver` on a sentinel to append placeholder batches; skeleton loading state; types in `types/feed.ts` and seed data in `data/mockPosts.ts`.
- **Paths:** Imports under `src/exercises/exercise8/` mirror the original `components` / `data` / `types` layout so files were copied **without rewriting import paths**.
- **Combined shell:** The original app’s `index.css` applied dark body styling from **`prefers-color-scheme`**. With the shared `@custom-variant dark` (class on `<html>` or `.dark` ancestors), the route wraps the feed in **`ExerciseOsDarkScope`**, which adds a local `.dark` container when the OS prefers dark so `dark:` utilities in the feed match the standalone behavior.

---

## Repository layout (this app)

```text
├── e2e/
│   ├── product-search.spec.ts   # Exercise 5 (navigates to /exercise-5)
│   └── registration.spec.ts     # Exercise 6 (navigates to /exercise-6)
├── playwright.config.ts
├── public/
│   ├── favicon.svg
│   └── icons.svg          # sprite for Exercise 2 links
├── src/
│   ├── App.tsx            # React Router routes + shared header
│   ├── main.tsx           # StrictMode + BrowserRouter
│   ├── index.css          # Tailwind v4 entry (`@import "tailwindcss"`)
│   ├── pages/             # Thin route components (one per exercise + home)
│   └── exercises/         # Original UI modules grouped by exercise
│       ├── exercise1/     # ProductCard
│       ├── exercise2/     # Navbar, landing, scoped CSS, assets
│       ├── exercise3/     # SettingsPanel
│       ├── exercise4/     # AnalyticsDashboard (formerly App.tsx)
│       ├── exercise5/     # ProductSearch + data + scoped CSS
│       ├── exercise6/     # MultiStepRegistrationForm
│       ├── exercise7/     # KanbanBoard + types
│       └── exercise8/     # Feed components, data, types
├── package.json
├── vite.config.ts         # @vitejs/plugin-react + @tailwindcss/vite
├── tsconfig*.json
├── eslint.config.js
└── README.md
```

---

## Tech stack

- **React 19** with **TypeScript**
- **Vite 8**
- **Tailwind CSS 4** via `@tailwindcss/vite`
- **React Router 7** (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`)

---

## Building for production

```bash
npm run build
```

Output is written to `dist/`. Serve it with any static file host or:

```bash
npm run preview
```

### GitHub Pages (or any sub-path hosting)

Vite defaults to base `/`. If the site is served from `https://<user>.github.io/<repo>/`, set `base` in `vite.config.ts` to `'/<repo>/'` and rebuild. With `BrowserRouter`, you must pass the same base:

```tsx
<BrowserRouter basename={import.meta.env.BASE_URL}>
```

This repository does **not** set a custom `base` by default so local and root-domain deploys work out of the box.

---

## Linting

ESLint uses the flat config from the Exercise 8 template. The rule **`react-hooks/set-state-in-effect`** is turned **off** project-wide so copied exercise code (and legitimate data-fetching patterns) does not require invasive refactors. `PostCard`’s `useMemo` dependencies were widened to `[post]` to satisfy `exhaustive-deps` without changing behavior in normal use.

---

## Credits

- Exercise 2 landing and assets follow the default **Vite + React** starter styling.
- Unsplash URLs in Exercise 1 are unchanged from the original exercise.

---

## License

Private / educational use (same as the parent Module 6 workspace). Add a SPDX license file here if you publish the repo publicly.
