import { NavLink, Outlet, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Exercise1Page from './pages/Exercise1Page'
import Exercise2Page from './pages/Exercise2Page'
import Exercise3Page from './pages/Exercise3Page'
import Exercise4Page from './pages/Exercise4Page'
import Exercise5Page from './pages/Exercise5Page'
import Exercise6Page from './pages/Exercise6Page'
import Exercise7Page from './pages/Exercise7Page'
import Exercise8Page from './pages/Exercise8Page'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
  }`

function Layout() {
  return (
    <div className="min-h-svh flex flex-col bg-slate-100 dark:bg-slate-950">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <NavLink to="/" className="text-base font-semibold text-slate-900 dark:text-white">
            Module 6 — Combined demos
          </NavLink>
          <nav className="flex flex-wrap gap-1" aria-label="Exercises">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/exercise-1" className={linkClass}>
              1
            </NavLink>
            <NavLink to="/exercise-2" className={linkClass}>
              2
            </NavLink>
            <NavLink to="/exercise-3" className={linkClass}>
              3
            </NavLink>
            <NavLink to="/exercise-4" className={linkClass}>
              4
            </NavLink>
            <NavLink to="/exercise-5" className={linkClass}>
              5
            </NavLink>
            <NavLink to="/exercise-6" className={linkClass}>
              6
            </NavLink>
            <NavLink to="/exercise-7" className={linkClass}>
              7
            </NavLink>
            <NavLink to="/exercise-8" className={linkClass}>
              8
            </NavLink>
          </nav>
        </div>
      </header>
      <div className="flex-1">
        <Outlet />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="exercise-1" element={<Exercise1Page />} />
        <Route path="exercise-2" element={<Exercise2Page />} />
        <Route path="exercise-3" element={<Exercise3Page />} />
        <Route path="exercise-4" element={<Exercise4Page />} />
        <Route path="exercise-5" element={<Exercise5Page />} />
        <Route path="exercise-6" element={<Exercise6Page />} />
        <Route path="exercise-7" element={<Exercise7Page />} />
        <Route path="exercise-8" element={<Exercise8Page />} />
      </Route>
    </Routes>
  )
}
