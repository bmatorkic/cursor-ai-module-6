import { Link } from 'react-router-dom'

const items = [
  {
    to: '/exercise-1',
    title: 'Exercise 1 — Product cards',
    description:
      'Reusable product cards with imagery, formatted price, star ratings, accessibility attributes, and an add-to-cart action (Tailwind-styled).',
  },
  {
    to: '/exercise-2',
    title: 'Exercise 2 — Navbar & landing',
    description:
      'Responsive marketing-style layout: sticky Navbar with search, profile menu, mobile drawer, plus the classic Vite + React hero and documentation links.',
  },
  {
    to: '/exercise-3',
    title: 'Exercise 3 — Account settings',
    description:
      'Tabbed settings experience covering profile, notifications, privacy, and appearance with accessible toggles and form patterns.',
  },
  {
    to: '/exercise-4',
    title: 'Exercise 4 — Analytics dashboard',
    description:
      'Operations-style dashboard with date and dimension filters, KPI cards, chart placeholders, and a sortable-style campaign table with dark mode toggle.',
  },
  {
    to: '/exercise-5',
    title: 'Exercise 5 — Product search',
    description:
      'Async-loaded catalog with search, category and price filters, sorting, pagination, empty and error states (Playwright-friendly test IDs preserved).',
  },
  {
    to: '/exercise-6',
    title: 'Exercise 6 — Multi-step registration',
    description:
      'Three-step account flow with inline validation, progress UI, simulated submit, and success handling.',
  },
  {
    to: '/exercise-7',
    title: 'Exercise 7 — Kanban board',
    description:
      'Drag-style task board across columns with priorities, due dates, assignees, and theme toggle persisted in localStorage.',
  },
  {
    to: '/exercise-8',
    title: 'Exercise 8 — Social feed',
    description:
      'Infinite-scroll style feed with composer, threaded comments, reactions, and skeleton loading states.',
  },
] as const

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        Module 6 combined application
      </h1>
      <p className="mt-3 text-slate-600 dark:text-slate-400">
        This repository bundles eight standalone Cursor Module 6 exercises into a single Vite +
        React 19 app. Use the numbered links in the header or the cards below to open each demo.
      </p>
      <ul className="mt-8 space-y-4">
        {items.map((item) => (
          <li key={item.to}>
            <Link
              to={item.to}
              className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-slate-600"
            >
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
              <p className="mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-400">Open demo →</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
