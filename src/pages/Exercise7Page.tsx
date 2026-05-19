import { useEffect, useState } from 'react'
import { KanbanBoard } from '../exercises/exercise7/components/kanban/KanbanBoard'

function readInitialDark(): boolean {
  if (typeof window === 'undefined') return false
  const stored = window.localStorage.getItem('kanban-theme')
  if (stored === 'dark') return true
  if (stored === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function Exercise7Page() {
  const [dark, setDark] = useState(readInitialDark)

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      window.localStorage.setItem('kanban-theme', 'dark')
    } else {
      root.classList.remove('dark')
      window.localStorage.setItem('kanban-theme', 'light')
    }
  }, [dark])

  return (
    <div className="relative min-h-[calc(100svh-4rem)] bg-slate-50 dark:bg-slate-950">
      <div className="absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          className="rounded-full border border-slate-300 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-800 shadow-sm backdrop-blur transition hover:bg-white dark:border-slate-600 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-900"
          aria-pressed={dark}
        >
          {dark ? 'Light mode' : 'Dark mode'}
        </button>
      </div>
      <KanbanBoard />
    </div>
  )
}
