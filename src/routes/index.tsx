import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main className="min-h-screen bg-transparent px-6 py-16 text-zinc-50 sm:px-8 lg:px-12">
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-6xl items-center">
        <div className="grid w-full gap-10 lg:grid-cols-[minmax(0,1.1fr)_320px] lg:items-start">
          <section className="max-w-3xl">
            <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">
              Content platform
            </div>
            <h1 className="mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Editorial workflows with a calmer interface.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
              A focused workspace for content planning, approvals, and team
              coordination styled with a darker documentation-inspired shell.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-white bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
              >
                Open login
              </Link>
              <Link
                to="/signup"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 px-5 text-sm font-medium text-zinc-100 transition-colors hover:bg-white/10"
              >
                Open sign up
              </Link>
              <div className="inline-flex h-10 items-center rounded-lg border border-white/10 bg-white/5 px-4 text-sm text-zinc-400">
                Routes <code className="ml-2 text-zinc-200">/login</code>
                <code className="ml-2 text-zinc-200">/signup</code>
              </div>
            </div>
          </section>

          <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur">
            <p className="text-sm font-medium text-white">Why this direction</p>
            <div className="mt-4 space-y-4 text-sm leading-7 text-zinc-400">
              <p>
                Muted surfaces, tight borders, and restrained contrast make the
                layout feel closer to modern docs products.
              </p>
              <p>
                The theme stays minimal so product content can carry the page
                instead of decorative marketing sections.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
