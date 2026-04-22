type SectionPageProps = {
  eyebrow: string
  title: string
  description: string
}

export function SectionPage({ eyebrow, title, description }: SectionPageProps) {
  return (
    <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl items-center">
        <section className="w-full rounded-[28px] border border-white/10 bg-zinc-950/70 p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur sm:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            {description}
          </p>
        </section>
      </div>
    </main>
  )
}
