import { Link, useRouterState } from '@tanstack/react-router'
import { useState } from 'react'

const menuItems = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Content Ideas', to: '/content-ideas' },
  { label: 'Contents', to: '/contents' },
  { label: 'Calendar', to: '/calendar' },
  { label: 'Assets', to: '/assets' },
  { label: 'Team', to: '/team' },
  { label: 'Settings', to: '/settings' },
] as const

export function AppShell({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  const isAuthPage = pathname === '/login' || pathname === '/signup'

  if (isAuthPage) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-transparent text-zinc-50">
      <header className="px-4 pt-4 sm:px-6 lg:px-8">
        <div className="grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-3xl border border-white/10 bg-zinc-950/75 p-3 shadow-[0_18px_40px_-22px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:gap-4 sm:p-4">
          <div className="inline-flex items-center gap-2">
            {!isSidebarOpen ? (
              <button
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 text-sm font-medium text-zinc-100 transition-colors hover:bg-white/[0.08] hover:text-white"
                aria-label="Show sidebar"
                title="Show sidebar"
              >
                <SidebarToggleIcon open={false} />
              </button>
            ) : null}

            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-2.5 py-2 pr-4 transition-colors hover:bg-white/[0.07]"
            >
              <span className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-cyan-300/95 via-sky-400 to-indigo-500 text-sm font-black tracking-[0.05em] text-zinc-950">
                CM
              </span>
              <span className="hidden text-sm font-semibold tracking-wide text-zinc-100 group-hover:text-white sm:inline">
                Creator Hub
              </span>
            </Link>
          </div>

          <label className="relative block min-w-0">
            <SearchIcon />
            <input
              type="search"
              placeholder="Search campaigns, assets, or teammates"
              className="h-12 w-full rounded-2xl border border-white/10 bg-white/[0.03] pl-11 pr-4 text-sm text-zinc-100 outline-none transition-colors placeholder:text-zinc-500 focus:border-cyan-300/60 focus:bg-zinc-900/80"
              aria-label="Search"
            />
          </label>

          <div className="inline-flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-100 transition-colors hover:bg-white/[0.08] hover:text-white"
              aria-label="Notifications"
            >
              <BellIcon />
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border border-zinc-950 bg-cyan-300" />
            </button>

            <button
              type="button"
              className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-2 py-2 pr-4 transition-colors hover:bg-white/[0.08]"
              aria-label="Open profile"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-200 via-rose-300 to-fuchsia-400 text-xs font-semibold tracking-wide text-zinc-950">
                AN
              </span>
              <span className="hidden text-sm font-medium text-zinc-200 sm:inline">
                Anna
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="lg:flex">
        <aside
          className={`overflow-hidden border-b border-white/10 bg-zinc-950/80 backdrop-blur transition-all duration-300 ease-out lg:min-h-screen lg:border-b-0 lg:border-r ${
            isSidebarOpen
              ? 'max-h-[32rem] px-5 py-6 opacity-100 lg:w-72 lg:max-h-none'
              : 'pointer-events-none max-h-0 px-5 py-0 opacity-0 lg:w-0 lg:max-h-none lg:px-0'
          }`}
          aria-hidden={!isSidebarOpen}
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                Content management
              </p>
              <h1 className="mt-2 text-lg font-semibold text-white">
                Workspace
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-200 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Hide sidebar"
              title="Hide sidebar"
            >
              <SidebarToggleIcon open />
            </button>
          </div>

          <nav className="mt-8 space-y-2">
            {menuItems.map((item) => {
              const active =
                pathname === item.to || pathname.startsWith(`${item.to}/`)

              return (
                <Link
                  key={item.to}
                  to={item.to as never}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition-colors ${
                    active
                      ? 'border-white/15 bg-white/10 text-white'
                      : 'border-transparent text-zinc-400 hover:border-white/10 hover:bg-white/5 hover:text-zinc-100'
                  }`}
                >
                  <span className="font-medium">{item.label}</span>
                  <span className="text-xs text-zinc-500">Open</span>
                </Link>
              )
            })}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18h6" />
      <path d="M5 17h14" />
      <path d="M7 17v-5a5 5 0 1 1 10 0v5" />
      <path d="M10 20a2 2 0 0 0 4 0" />
    </svg>
  )
}

function SidebarToggleIcon({ open }: { open: boolean }) {
  return open ? (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 18l-6-6 6-6" />
    </svg>
  ) : (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 6h13" />
      <path d="M3 12h18" />
      <path d="M8 18h13" />
    </svg>
  )
}
