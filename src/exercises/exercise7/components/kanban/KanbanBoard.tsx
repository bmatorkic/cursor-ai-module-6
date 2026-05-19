import { type FormEvent, useId, useMemo, useState } from 'react'
import type { ColumnDef, ColumnId, Priority, Task } from './types'

const COLUMNS: ColumnDef[] = [
  {
    id: 'todo',
    title: 'Todo',
    accentClass:
      'border-slate-200 bg-slate-100/80 dark:border-slate-700 dark:bg-slate-900/60',
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    accentClass:
      'border-amber-200 bg-amber-50/80 dark:border-amber-900/60 dark:bg-amber-950/40',
  },
  {
    id: 'done',
    title: 'Done',
    accentClass:
      'border-emerald-200 bg-emerald-50/80 dark:border-emerald-900/50 dark:bg-emerald-950/35',
  },
]

const PRIORITIES: Priority[] = ['low', 'medium', 'high', 'urgent']

const PRIORITY_STYLES: Record<
  Priority,
  string
> = {
  low: 'bg-slate-200 text-slate-800 ring-slate-300/60 dark:bg-slate-700 dark:text-slate-100 dark:ring-slate-500/40',
  medium:
    'bg-sky-200 text-sky-950 ring-sky-400/40 dark:bg-sky-900/80 dark:text-sky-100 dark:ring-sky-500/30',
  high: 'bg-amber-200 text-amber-950 ring-amber-400/50 dark:bg-amber-900/70 dark:text-amber-50 dark:ring-amber-500/35',
  urgent:
    'bg-rose-200 text-rose-950 ring-rose-400/50 dark:bg-rose-900/80 dark:text-rose-50 dark:ring-rose-500/40',
}

function formatDueDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function isDueSoon(iso: string): boolean {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return false
  const now = new Date()
  const diff = d.getTime() - now.getTime()
  return diff >= 0 && diff <= 1000 * 60 * 60 * 24 * 3
}

function isOverdue(iso: string): boolean {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  d.setHours(0, 0, 0, 0)
  return d < today
}

let idCounter = 0
function createTaskId(): string {
  idCounter += 1
  return `task-${Date.now()}-${idCounter}`
}

const SEED_TASKS: Task[] = [
  {
    id: 'seed-1',
    title: 'Draft project brief',
    columnId: 'done',
    assignees: ['Alex Rivera', 'Jordan Lee'],
    dueDate: '2026-05-10',
    priority: 'medium',
  },
  {
    id: 'seed-2',
    title: 'Wireframe dashboard flows',
    columnId: 'in-progress',
    assignees: ['Sam Patel'],
    dueDate: '2026-05-18',
    priority: 'high',
  },
  {
    id: 'seed-3',
    title: 'API contract review',
    columnId: 'todo',
    assignees: ['Alex Rivera', 'Taylor Kim', 'Morgan Wu'],
    dueDate: '2026-05-22',
    priority: 'urgent',
  },
  {
    id: 'seed-4',
    title: 'Update README screenshots',
    columnId: 'todo',
    assignees: ['Jordan Lee'],
    dueDate: '2026-06-01',
    priority: 'low',
  },
]

function initials(name: string): string {
  const parts = name.trim().split(/\s+/)
  const a = parts[0]?.[0] ?? ''
  const b = parts[1]?.[0] ?? ''
  return (a + b).toUpperCase() || '?'
}

function TaskCard({ task }: { task: Task }) {
  const overdue = isOverdue(task.dueDate)
  const soon = !overdue && isDueSoon(task.dueDate)

  return (
    <article
      className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm ring-1 ring-black/5 dark:border-slate-700 dark:bg-slate-900 dark:ring-white/10"
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('application/x-kanban-task-id', task.id)
        e.dataTransfer.effectAllowed = 'move'
      }}
      role="listitem"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-left text-sm font-semibold leading-snug text-slate-900 dark:text-slate-50">
          {task.title}
        </h3>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ring-1 ring-inset ${PRIORITY_STYLES[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex -space-x-2" aria-label="Assignees">
          {task.assignees.map((name) => (
            <span
              key={name}
              title={name}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-indigo-500 text-[10px] font-bold text-white dark:border-slate-900"
            >
              {initials(name)}
            </span>
          ))}
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {task.assignees.join(', ')}
        </span>
      </div>

      <p
        className={`mt-2 text-xs font-medium ${
          overdue
            ? 'text-rose-600 dark:text-rose-400'
            : soon
              ? 'text-amber-700 dark:text-amber-300'
              : 'text-slate-600 dark:text-slate-400'
        }`}
      >
        Due {formatDueDate(task.dueDate)}
        {overdue ? ' · Overdue' : soon ? ' · Soon' : ''}
      </p>
    </article>
  )
}

/**
 * Visual placeholder for future drag-and-drop (e.g. @dnd-kit/core).
 * Handles dragover/drop preventDefault so drops do not navigate the page.
 */
function DndColumnPlaceholder({
  columnId,
  label,
}: {
  columnId: ColumnId
  label: string
}) {
  return (
    <div
      role="region"
      aria-label={`${label} drop zone`}
      data-dnd-placeholder
      data-column-id={columnId}
      className="mt-2 flex min-h-[52px] items-center justify-center rounded-lg border-2 border-dashed border-slate-300/80 bg-slate-50/50 text-center text-xs text-slate-500 dark:border-slate-600 dark:bg-slate-800/40 dark:text-slate-400"
      onDragOver={(e) => {
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
      }}
      onDrop={(e) => {
        e.preventDefault()
        // Placeholder: integrate @dnd-kit or native DnD to move tasks between columns.
        void e.dataTransfer.getData('application/x-kanban-task-id')
      }}
    >
      <span className="px-2">
        Drop tasks here — drag-and-drop wiring pending ({columnId})
      </span>
    </div>
  )
}

function DndBetweenCardsPlaceholder({ columnId }: { columnId: ColumnId }) {
  return (
    <div
      aria-hidden
      data-dnd-between-placeholder
      data-column-id={columnId}
      className="my-1 h-2 rounded-md border border-dashed border-transparent bg-slate-100/0 transition-colors hover:border-slate-300 hover:bg-slate-100/80 dark:hover:border-slate-600 dark:hover:bg-slate-800/60"
      onDragOver={(e) => {
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
      }}
      onDrop={(e) => {
        e.preventDefault()
      }}
      title="Reorder placeholder — connect DnD library to reorder cards"
    />
  )
}

export function KanbanBoard() {
  const formId = useId()
  const [tasks, setTasks] = useState<Task[]>(SEED_TASKS)
  const [search, setSearch] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'all'>('all')
  const [assigneeFilter, setAssigneeFilter] = useState<string>('all')

  const [newTitle, setNewTitle] = useState('')
  const [newColumn, setNewColumn] = useState<ColumnId>('todo')
  const [newAssignees, setNewAssignees] = useState('')
  const [newDue, setNewDue] = useState('')
  const [newPriority, setNewPriority] = useState<Priority>('medium')

  const allAssignees = useMemo(() => {
    const set = new Set<string>()
    for (const t of tasks) {
      for (const a of t.assignees) set.add(a)
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [tasks])

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase()
    return tasks.filter((t) => {
      if (priorityFilter !== 'all' && t.priority !== priorityFilter)
        return false
      if (assigneeFilter !== 'all' && !t.assignees.includes(assigneeFilter))
        return false
      if (!q) return true
      return (
        t.title.toLowerCase().includes(q) ||
        t.assignees.some((a) => a.toLowerCase().includes(q))
      )
    })
  }, [tasks, search, priorityFilter, assigneeFilter])

  function addTask(e: FormEvent) {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title) return
    const assignees = newAssignees
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const dueDate =
      newDue ||
      new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString().slice(0, 10)

    setTasks((prev) => [
      ...prev,
      {
        id: createTaskId(),
        title,
        columnId: newColumn,
        assignees: assignees.length ? assignees : ['Unassigned'],
        dueDate,
        priority: newPriority,
      },
    ])
    setNewTitle('')
    setNewAssignees('')
    setNewDue('')
    setNewPriority('medium')
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Kanban board
          </h1>
          <p className="mt-1 max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Columns, task metadata, quick add, filters, and dashed drop zones
            ready for a drag-and-drop library.
          </p>
        </div>
      </header>

      <section
        aria-labelledby={`${formId}-filters`}
        className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60"
      >
        <h2 id={`${formId}-filters`} className="sr-only">
          Filter and search
        </h2>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-4">
          <div className="flex-1">
            <label
              htmlFor={`${formId}-search`}
              className="block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Search
            </label>
            <input
              id={`${formId}-search`}
              type="search"
              placeholder="Search title or assignee…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none ring-0 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/25"
            />
          </div>
          <div className="w-full sm:max-w-[180px]">
            <label
              htmlFor={`${formId}-priority`}
              className="block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Priority
            </label>
            <select
              id={`${formId}-priority`}
              value={priorityFilter}
              onChange={(e) =>
                setPriorityFilter(e.target.value as Priority | 'all')
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/25"
            >
              <option value="all">All priorities</option>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div className="w-full sm:max-w-[220px]">
            <label
              htmlFor={`${formId}-assignee`}
              className="block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Assignee
            </label>
            <select
              id={`${formId}-assignee`}
              value={assigneeFilter}
              onChange={(e) => setAssigneeFilter(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/25"
            >
              <option value="all">Everyone</option>
              {allAssignees.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section
        aria-labelledby={`${formId}-add`}
        className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60"
      >
        <h2
          id={`${formId}-add`}
          className="text-sm font-semibold text-slate-900 dark:text-slate-100"
        >
          Add task
        </h2>
        <form
          onSubmit={addTask}
          className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:items-end"
        >
          <div className="lg:col-span-2">
            <label
              htmlFor={`${formId}-title`}
              className="block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Title
            </label>
            <input
              id={`${formId}-title`}
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="What needs to be done?"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/25"
            />
          </div>
          <div>
            <label
              htmlFor={`${formId}-col`}
              className="block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Column
            </label>
            <select
              id={`${formId}-col`}
              value={newColumn}
              onChange={(e) => setNewColumn(e.target.value as ColumnId)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/25"
            >
              {COLUMNS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div className="lg:col-span-2">
            <label
              htmlFor={`${formId}-people`}
              className="block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Assignees (comma-separated)
            </label>
            <input
              id={`${formId}-people`}
              value={newAssignees}
              onChange={(e) => setNewAssignees(e.target.value)}
              placeholder="Alex Rivera, Jordan Lee"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/25"
            />
          </div>
          <div>
            <label
              htmlFor={`${formId}-due`}
              className="block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Due date
            </label>
            <input
              id={`${formId}-due`}
              type="date"
              value={newDue}
              onChange={(e) => setNewDue(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/25"
            />
          </div>
          <div>
            <label
              htmlFor={`${formId}-newp`}
              className="block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Priority
            </label>
            <select
              id={`${formId}-newp`}
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value as Priority)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/25"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              type="submit"
              className="mt-5 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 lg:mt-6"
            >
              Add task
            </button>
          </div>
        </form>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {COLUMNS.map((col) => {
          const colTasks = filteredTasks.filter((t) => t.columnId === col.id)
          return (
            <section
              key={col.id}
              aria-labelledby={`${formId}-col-${col.id}`}
              className={`flex max-h-[min(70vh,720px)] flex-col rounded-2xl border p-3 shadow-inner ${col.accentClass}`}
              onDragOver={(e) => {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'move'
              }}
              onDrop={(e) => {
                e.preventDefault()
                const id = e.dataTransfer.getData('application/x-kanban-task-id')
                if (!id) return
                setTasks((prev) =>
                  prev.map((t) =>
                    t.id === id ? { ...t, columnId: col.id } : t,
                  ),
                )
              }}
            >
              <div className="flex items-center justify-between gap-2 px-1 pb-2">
                <h2
                  id={`${formId}-col-${col.id}`}
                  className="text-sm font-semibold text-slate-800 dark:text-slate-100"
                >
                  {col.title}
                </h2>
                <span className="rounded-full bg-white/80 px-2 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:ring-slate-600">
                  {colTasks.length}
                </span>
              </div>

              <div
                className="flex min-h-0 flex-1 flex-col gap-0 overflow-y-auto pr-1"
                role="list"
              >
                {colTasks.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-slate-300/80 bg-white/40 px-3 py-6 text-center text-xs text-slate-500 dark:border-slate-600 dark:bg-slate-900/30 dark:text-slate-400">
                    No tasks match your filters in this column.
                  </p>
                ) : (
                  colTasks.map((task, index) => (
                    <div key={task.id}>
                      {index > 0 ? (
                        <DndBetweenCardsPlaceholder columnId={col.id} />
                      ) : null}
                      <TaskCard task={task} />
                    </div>
                  ))
                )}
                <DndColumnPlaceholder columnId={col.id} label={col.title} />
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
