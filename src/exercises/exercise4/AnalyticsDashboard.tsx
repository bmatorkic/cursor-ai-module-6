import { useEffect, useMemo, useState } from 'react'

const THEME_KEY = 'analytics-dashboard-theme'

type Row = {
  id: string
  date: string
  region: string
  channel: string
  status: string
  campaign: string
  revenue: number
  conversions: number
}

const SEED: Row[] = [
  {
    id: '1',
    date: '2026-05-01',
    region: 'North America',
    channel: 'Organic',
    status: 'Active',
    campaign: 'Spring push',
    revenue: 12400,
    conversions: 312,
  },
  {
    id: '2',
    date: '2026-05-02',
    region: 'Europe',
    channel: 'Paid search',
    status: 'Active',
    campaign: 'Brand terms',
    revenue: 8900,
    conversions: 198,
  },
  {
    id: '3',
    date: '2026-05-03',
    region: 'North America',
    channel: 'Email',
    status: 'Paused',
    campaign: 'Lifecycle Q2',
    revenue: 5600,
    conversions: 421,
  },
  {
    id: '4',
    date: '2026-05-04',
    region: 'APAC',
    channel: 'Social',
    status: 'Active',
    campaign: 'Product launch',
    revenue: 15200,
    conversions: 267,
  },
  {
    id: '5',
    date: '2026-05-05',
    region: 'Europe',
    channel: 'Organic',
    status: 'Active',
    campaign: 'Content hub',
    revenue: 7200,
    conversions: 189,
  },
  {
    id: '6',
    date: '2026-05-06',
    region: 'North America',
    channel: 'Paid search',
    status: 'Draft',
    campaign: 'Competitor conquest',
    revenue: 4100,
    conversions: 94,
  },
  {
    id: '7',
    date: '2026-05-07',
    region: 'LATAM',
    channel: 'Affiliate',
    status: 'Active',
    campaign: 'Partner network',
    revenue: 3800,
    conversions: 156,
  },
  {
    id: '8',
    date: '2026-05-08',
    region: 'APAC',
    channel: 'Email',
    status: 'Active',
    campaign: 'Win-back',
    revenue: 6100,
    conversions: 203,
  },
]

function formatCurrency(n: number) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}

function formatNumber(n: number) {
  return new Intl.NumberFormat(undefined).format(n)
}

function ChartPlaceholder({
  title,
  subtitle,
  className = '',
}: {
  title: string
  subtitle?: string
  className?: string
}) {
  return (
    <div
      className={`flex flex-col rounded-xl border border-dashed border-slate-300/80 bg-slate-100/60 p-5 dark:border-slate-600/80 dark:bg-slate-900/40 ${className}`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {title}
          </h3>
          {subtitle ? (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          ) : null}
        </div>
        <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-400">
          Placeholder
        </span>
      </div>
      <div className="relative flex min-h-[200px] flex-1 flex-col items-center justify-center rounded-lg bg-linear-to-b from-white/80 to-slate-50/50 dark:from-slate-950/50 dark:to-slate-900/30">
        <div className="absolute inset-x-8 top-1/2 h-px -translate-y-6 bg-linear-to-r from-transparent via-emerald-400/40 to-transparent dark:via-emerald-500/30" />
        <div className="absolute inset-x-12 top-1/2 h-px translate-y-2 bg-linear-to-r from-transparent via-slate-300/60 to-transparent dark:via-slate-600/50" />
        <div className="absolute inset-x-16 top-1/2 h-px translate-y-10 bg-linear-to-r from-transparent via-indigo-400/35 to-transparent dark:via-indigo-500/25" />
        <p className="relative z-10 text-sm font-medium text-slate-500 dark:text-slate-400">
          Chart area — wire your library here
        </p>
        <p className="relative z-10 mt-1 max-w-xs text-center text-xs text-slate-400 dark:text-slate-500">
          e.g. Recharts, Chart.js, or ECharts
        </p>
      </div>
    </div>
  )
}

function KpiCard({
  label,
  value,
  delta,
  positive,
}: {
  label: string
  value: string
  delta: string
  positive?: boolean
}) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm ring-1 ring-slate-950/5 dark:border-slate-800 dark:bg-slate-900/80 dark:ring-white/5">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 tabular-nums dark:text-white">
        {value}
      </p>
      <p
        className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
          positive === undefined
            ? 'text-slate-500 dark:text-slate-400'
            : positive
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-rose-600 dark:text-rose-400'
        }`}
      >
        <span aria-hidden>{positive === true ? '↑' : positive === false ? '↓' : '—'}</span>
        {delta}
      </p>
    </div>
  )
}

export default function AnalyticsDashboard() {
  const [dark, setDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false,
  )
  const [dateFrom, setDateFrom] = useState('2026-05-01')
  const [dateTo, setDateTo] = useState('2026-05-31')
  const [region, setRegion] = useState<string>('All')
  const [channel, setChannel] = useState<string>('All')
  const [status, setStatus] = useState<string>('All')

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem(THEME_KEY, 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem(THEME_KEY, 'light')
    }
  }, [dark])

  const filtered = useMemo(() => {
    return SEED.filter((r) => {
      if (r.date < dateFrom || r.date > dateTo) return false
      if (region !== 'All' && r.region !== region) return false
      if (channel !== 'All' && r.channel !== channel) return false
      if (status !== 'All' && r.status !== status) return false
      return true
    })
  }, [dateFrom, dateTo, region, channel, status])

  const totals = useMemo(() => {
    const revenue = filtered.reduce((s, r) => s + r.revenue, 0)
    const conversions = filtered.reduce((s, r) => s + r.conversions, 0)
    const rows = filtered.length
    const cvr = revenue > 0 ? (conversions / revenue) * 100 : 0
    return { revenue, conversions, rows, cvr }
  }, [filtered])

  const regions = ['All', ...new Set(SEED.map((r) => r.region))]
  const channels = ['All', ...new Set(SEED.map((r) => r.channel))]
  const statuses = ['All', ...new Set(SEED.map((r) => r.status))]

  return (
    <div className="min-h-svh bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Operations
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Analytics dashboard
            </h1>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              Performance overview with filters and export-ready tables
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-pressed={dark}
            >
              <span className="sr-only">Toggle dark mode</span>
              <span className="text-base" aria-hidden>
                {dark ? '☀️' : '🌙'}
              </span>
              {dark ? 'Light' : 'Dark'}
            </button>
            <button
              type="button"
              className="hidden rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 sm:inline-flex dark:bg-emerald-500 dark:hover:bg-emerald-400"
            >
              Export
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <section
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
          aria-label="Filters"
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Filters &amp; date range
            </h2>
            <button
              type="button"
              className="text-xs font-medium text-emerald-600 underline-offset-2 hover:underline dark:text-emerald-400"
              onClick={() => {
                setDateFrom('2026-05-01')
                setDateTo('2026-05-31')
                setRegion('All')
                setChannel('All')
                setStatus('All')
              }}
            >
              Reset filters
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                From
              </span>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none ring-emerald-500/0 transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-emerald-400"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                To
              </span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-emerald-400"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Region
              </span>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {regions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Channel
              </span>
              <select
                value={channel}
                onChange={(e) => setChannel(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {channels.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Status
              </span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {statuses.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section aria-label="Key metrics">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              KPIs
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Based on filtered rows ({filtered.length})
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard
              label="Attributed revenue"
              value={formatCurrency(totals.revenue)}
              delta="vs. prior period (demo)"
              positive
            />
            <KpiCard
              label="Conversions"
              value={formatNumber(totals.conversions)}
              delta="Attributed to selection"
            />
            <KpiCard
              label="Active campaigns"
              value={formatNumber(totals.rows)}
              delta="Rows in view"
            />
            <KpiCard
              label="Conv. density"
              value={`${totals.cvr.toFixed(2)} conv / $1k`}
              delta="Illustrative ratio"
            />
          </div>
        </section>

        <section aria-label="Charts">
          <h2 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
            Trends
          </h2>
          <div className="grid gap-4 lg:grid-cols-3">
            <ChartPlaceholder
              title="Revenue over time"
              subtitle="Daily or weekly aggregation"
              className="lg:col-span-2"
            />
            <ChartPlaceholder
              title="Channel mix"
              subtitle="Share of attributed revenue"
            />
            <ChartPlaceholder
              title="Funnel stages"
              subtitle="Awareness → trial → paid"
            />
            <ChartPlaceholder
              title="Cohort retention"
              subtitle="Week 0–8 curves"
              className="lg:col-span-2"
            />
          </div>
        </section>

        <section aria-label="Detailed data">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Campaign detail
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sorting and pagination can plug in here
            </p>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900">
                    <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                      Date
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                      Campaign
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                      Region
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                      Channel
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 font-semibold text-slate-600 dark:text-slate-300">
                      Status
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-right font-semibold text-slate-600 dark:text-slate-300">
                      Revenue
                    </th>
                    <th className="whitespace-nowrap px-4 py-3 text-right font-semibold text-slate-600 dark:text-slate-300">
                      Conversions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400"
                      >
                        No rows match your filters. Try widening the date range or
                        clearing filters.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((r) => (
                      <tr
                        key={r.id}
                        className="border-b border-slate-100 last:border-0 dark:border-slate-800/80"
                      >
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-slate-600 dark:text-slate-300">
                          {r.date}
                        </td>
                        <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                          {r.campaign}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                          {r.region}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                          {r.channel}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span
                            className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                              r.status === 'Active'
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : r.status === 'Paused'
                                  ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
                                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-900 dark:text-slate-100">
                          {formatCurrency(r.revenue)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-slate-600 dark:text-slate-300">
                          {formatNumber(r.conversions)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
        Demo data for layout — connect your API or warehouse query.
      </footer>
    </div>
  )
}
