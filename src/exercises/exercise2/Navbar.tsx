import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react'

export type NavItem = {
  label: string
  href: string
}

export type NavbarProps = {
  brandName?: string
  items?: NavItem[]
  userName?: string
  userInitials?: string
  /** Optional controlled search value */
  searchValue?: string
  defaultSearchValue?: string
  onSearchChange?: (value: string) => void
}

const defaultItems: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'Products', href: '#' },
  { label: 'Docs', href: '#' },
  { label: 'Pricing', href: '#' },
]

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect width="32" height="32" rx="8" className="fill-violet-600" />
      <path
        d="M9 16.5L14 22L23 11"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Navbar({
  brandName = 'Acme',
  items = defaultItems,
  userName = 'Alex Morgan',
  userInitials = 'AM',
  searchValue: controlledSearch,
  defaultSearchValue = '',
  onSearchChange,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [navHeight, setNavHeight] = useState(64)
  const [uncontrolledSearch, setUncontrolledSearch] = useState(defaultSearchValue)

  const headerRef = useRef<HTMLElement>(null)
  const profileWrapRef = useRef<HTMLDivElement>(null)
  const mobilePanelRef = useRef<HTMLDivElement>(null)
  const searchId = useId()
  const mobileSearchId = `${searchId}-mobile`

  const isSearchControlled = controlledSearch !== undefined
  const search = isSearchControlled ? controlledSearch! : uncontrolledSearch

  const setSearch = useCallback(
    (v: string) => {
      if (!isSearchControlled) setUncontrolledSearch(v)
      onSearchChange?.(v)
    },
    [isSearchControlled, onSearchChange],
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setNavHeight(el.offsetHeight))
    ro.observe(el)
    setNavHeight(el.offsetHeight)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileOpen])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node
      if (profileWrapRef.current && !profileWrapRef.current.contains(t)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        setProfileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onResize = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [mobileOpen])

  const onMobileKeyNav = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !mobileOpen || !mobilePanelRef.current) return
    const focusables = mobilePanelRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    )
    const list = Array.from(focusables).filter((el) => el.offsetParent !== null)
    if (list.length === 0) return
    const first = list[0]
    const last = list[list.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const headerSurface = scrolled
    ? 'border-b border-zinc-200/80 bg-white/85 shadow-sm backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/85'
    : 'border-b border-transparent bg-white/70 backdrop-blur-sm dark:bg-zinc-950/60'

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-out ${headerSurface}`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 transition-[padding] duration-300 ease-out lg:gap-6 lg:px-6 lg:py-3.5">
          <a
            href="#"
            className="group flex shrink-0 items-center gap-2 rounded-lg outline-none ring-violet-500/40 transition-transform duration-200 hover:scale-[1.02] focus-visible:ring-2"
          >
            <LogoMark className="h-9 w-9 transition-transform duration-300 group-hover:rotate-[-4deg]" />
            <span className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              {brandName}
            </span>
          </a>

          <nav
            className="hidden flex-1 items-center justify-center gap-1 lg:flex"
            aria-label="Main"
          >
            {items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 outline-none transition-colors duration-200 hover:bg-zinc-100 hover:text-zinc-900 focus-visible:ring-2 focus-visible:ring-violet-500/50 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden min-w-0 flex-1 max-w-md lg:block">
            <label htmlFor={searchId} className="sr-only">
              Search
            </label>
            <div className="relative">
              <span
                className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-zinc-400"
                aria-hidden
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="7" strokeWidth="2" />
                  <path d="M20 20L16.5 16.5" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <input
                id={searchId}
                type="search"
                placeholder="Search…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-white/80 py-2 pl-9 pr-3 text-sm text-zinc-900 shadow-sm outline-none transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-zinc-400 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-100 dark:focus:border-violet-500"
              />
            </div>
          </div>

          <div className="relative ml-auto hidden lg:block" ref={profileWrapRef}>
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={profileOpen}
              onClick={() => setProfileOpen((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-zinc-200 bg-white/90 py-1 pl-1 pr-2 text-left shadow-sm outline-none transition-[transform,box-shadow,border-color] duration-200 hover:border-zinc-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-violet-500/40 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900/90 dark:hover:border-zinc-600"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-fuchsia-500 text-sm font-semibold text-white">
                {userInitials}
              </span>
              <span className="max-w-36 truncate text-sm font-medium text-zinc-800 dark:text-zinc-100">
                {userName}
              </span>
              <svg
                className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden
              >
                <path d="M6 9l6 6 6-6" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            <div
              role="menu"
              aria-hidden={!profileOpen}
              className={`absolute right-0 z-50 mt-2 w-56 origin-top-right rounded-xl border border-zinc-200 bg-white p-1 shadow-lg outline-none transition-[opacity,transform] duration-200 ease-out dark:border-zinc-700 dark:bg-zinc-900 ${
                profileOpen
                  ? 'pointer-events-auto scale-100 opacity-100'
                  : 'pointer-events-none scale-95 opacity-0'
              }`}
            >
              <a
                role="menuitem"
                href="#"
                className="block rounded-lg px-3 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Profile
              </a>
              <a
                role="menuitem"
                href="#"
                className="block rounded-lg px-3 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Settings
              </a>
              <hr className="my-1 border-zinc-100 dark:border-zinc-800" />
              <a
                role="menuitem"
                href="#"
                className="block rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
              >
                Sign out
              </a>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white/90 text-zinc-800 shadow-sm outline-none transition-[transform,background-color] duration-200 hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-violet-500/40 active:scale-95 lg:hidden dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-100 dark:hover:bg-zinc-800"
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="sr-only">{mobileOpen ? 'Close menu' : 'Open menu'}</span>
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile overlay + drawer (below sticky header) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 lg:hidden transition-opacity duration-300 ease-out ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        style={{ top: navHeight }}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          tabIndex={mobileOpen ? 0 : -1}
          className="absolute inset-0 bg-zinc-950/40 backdrop-blur-[2px]"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        />
        <div
          id="mobile-menu"
          ref={mobilePanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onKeyDown={onMobileKeyNav}
          className={`absolute right-0 top-0 bottom-0 flex w-full max-w-sm flex-col border-l border-zinc-200 bg-white shadow-2xl transition-transform duration-300 ease-out will-change-transform dark:border-zinc-800 dark:bg-zinc-950 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          inert={!mobileOpen ? true : undefined}
        >
          <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5">
            <div>
              <label htmlFor={mobileSearchId} className="mb-2 block text-xs font-medium uppercase tracking-wide text-zinc-500">
                Search
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-zinc-400">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="11" cy="11" r="7" strokeWidth="2" />
                    <path d="M20 20L16.5 16.5" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </span>
                <input
                  id={mobileSearchId}
                  type="search"
                  placeholder="Search…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/25 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </div>
            </div>

            <nav className="flex flex-col gap-1" aria-label="Mobile main">
              {items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="rounded-lg px-3 py-3 text-base font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-900"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-auto border-t border-zinc-100 pt-4 dark:border-zinc-800">
              <p className="px-1 text-xs font-medium uppercase tracking-wide text-zinc-500">
                Account
              </p>
              <div className="mt-2 flex items-center gap-3 rounded-xl border border-zinc-100 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-900/50">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-fuchsia-500 text-sm font-semibold text-white">
                  {userInitials}
                </span>
                <div className="min-w-0 flex-1 text-left">
                  <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {userName}
                  </p>
                  <p className="truncate text-xs text-zinc-500">Signed in</p>
                </div>
              </div>
              <div className="mt-3 flex flex-col gap-1">
                <a
                  href="#"
                  className="rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  onClick={() => setMobileOpen(false)}
                >
                  Profile
                </a>
                <a
                  href="#"
                  className="rounded-lg px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  onClick={() => setMobileOpen(false)}
                >
                  Settings
                </a>
                <a
                  href="#"
                  className="rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign out
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
