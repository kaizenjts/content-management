import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
  head: () => ({
    meta: [
      {
        title: 'Dashboard | Content Management',
      },
    ],
  }),
})

type ContentStatus =
  | 'idea'
  | 'scripting'
  | 'ready to shoot'
  | 'editing'
  | 'review'
  | 'scheduled'
  | 'published'

type Platform = 'TikTok' | 'Instagram' | 'YouTube' | 'Threads' | 'X'

type ActivityType =
  | 'status_changed'
  | 'new_content'
  | 'comment_added'
  | 'asset_uploaded'

type DashboardState = 'ready' | 'loading' | 'error' | 'empty'

type ContentItem = {
  id: string
  title: string
  platform: Platform
  assignee: string
  dueDate: string
  status: ContentStatus
}

type ScheduledItem = {
  id: string
  title: string
  platform: Platform
  publishDate: string
  status: 'scheduled'
}

type PublishedItem = {
  id: string
  title: string
  platform: Platform
  publishedDate: string
}

type ActivityItem = {
  id: string
  type: ActivityType
  message: string
  time: string
}

const statusOrder: ContentStatus[] = [
  'idea',
  'scripting',
  'ready to shoot',
  'editing',
  'review',
  'scheduled',
  'published',
]

const dashboardState: DashboardState = 'ready'

const contentItems: ContentItem[] = [
  {
    id: 'cnt-001',
    title: '7 mistakes new creators make on short-form hooks',
    platform: 'TikTok',
    assignee: 'Ari',
    dueDate: '2026-04-17',
    status: 'editing',
  },
  {
    id: 'cnt-002',
    title: 'Monthly creator workflow setup reel',
    platform: 'Instagram',
    assignee: 'Maya',
    dueDate: '2026-04-16',
    status: 'review',
  },
  {
    id: 'cnt-003',
    title: 'How we repurpose one video into five posts',
    platform: 'YouTube',
    assignee: 'Jordan',
    dueDate: '2026-04-15',
    status: 'ready to shoot',
  },
  {
    id: 'cnt-004',
    title: 'Founder POV thread: building in public',
    platform: 'X',
    assignee: 'Ari',
    dueDate: '2026-04-23',
    status: 'scheduled',
  },
  {
    id: 'cnt-005',
    title: 'Behind-the-scenes: our filming day checklist',
    platform: 'Threads',
    assignee: 'Sam',
    dueDate: '2026-04-11',
    status: 'scripting',
  },
  {
    id: 'cnt-006',
    title: 'Creator pricing myths in 60 seconds',
    platform: 'TikTok',
    assignee: 'Maya',
    dueDate: '2026-04-22',
    status: 'published',
  },
  {
    id: 'cnt-007',
    title: 'My weekly content planning board walkthrough',
    platform: 'Instagram',
    assignee: 'Sam',
    dueDate: '2026-04-24',
    status: 'idea',
  },
  {
    id: 'cnt-008',
    title: 'Audience Q&A: what to post when you are busy',
    platform: 'YouTube',
    assignee: 'Jordan',
    dueDate: '2026-04-12',
    status: 'editing',
  },
  {
    id: 'cnt-009',
    title: 'Content batching system for solo creators',
    platform: 'Instagram',
    assignee: 'Ari',
    dueDate: '2026-04-21',
    status: 'published',
  },
  {
    id: 'cnt-010',
    title: 'Stop over-editing your first drafts',
    platform: 'X',
    assignee: 'Maya',
    dueDate: '2026-04-18',
    status: 'review',
  },
]

const recentPublishedItems: PublishedItem[] = [
  {
    id: 'pub-001',
    title: 'Creator pricing myths in 60 seconds',
    platform: 'TikTok',
    publishedDate: '2026-04-22',
  },
  {
    id: 'pub-002',
    title: 'Content batching system for solo creators',
    platform: 'Instagram',
    publishedDate: '2026-04-21',
  },
  {
    id: 'pub-003',
    title: '2-hour scripting routine for busy founders',
    platform: 'YouTube',
    publishedDate: '2026-04-19',
  },
]

const upcomingSchedule: ScheduledItem[] = [
  {
    id: 'sch-001',
    title: 'Founder POV thread: building in public',
    platform: 'X',
    publishDate: '2026-04-23',
    status: 'scheduled',
  },
  {
    id: 'sch-002',
    title: '5 mistakes in your first brand deal',
    platform: 'Instagram',
    publishDate: '2026-04-24',
    status: 'scheduled',
  },
  {
    id: 'sch-003',
    title: 'Minimal gear setup for creator studios',
    platform: 'YouTube',
    publishDate: '2026-04-26',
    status: 'scheduled',
  },
]

const recentActivity: ActivityItem[] = [
  {
    id: 'act-001',
    type: 'status_changed',
    message:
      'Status changed: "Creator pricing myths in 60 seconds" moved from review to published.',
    time: '12m ago',
  },
  {
    id: 'act-002',
    type: 'new_content',
    message:
      'New content created: "My weekly content planning board walkthrough".',
    time: '1h ago',
  },
  {
    id: 'act-003',
    type: 'comment_added',
    message:
      'Comment added on "Stop over-editing your first drafts": "Hook needs stronger opening line."',
    time: '3h ago',
  },
  {
    id: 'act-004',
    type: 'asset_uploaded',
    message:
      'Assets uploaded for "How we repurpose one video into five posts".',
    time: '5h ago',
  },
]

const statusConfig: Record<
  ContentStatus,
  {
    label: string
    accent: string
  }
> = {
  idea: { label: 'Idea', accent: 'bg-sky-400' },
  scripting: { label: 'Scripting', accent: 'bg-violet-400' },
  'ready to shoot': { label: 'Ready to shoot', accent: 'bg-cyan-300' },
  editing: { label: 'Editing', accent: 'bg-amber-300' },
  review: { label: 'Review', accent: 'bg-indigo-300' },
  scheduled: { label: 'Scheduled', accent: 'bg-emerald-300' },
  published: { label: 'Published', accent: 'bg-green-400' },
}

const activityConfig: Record<ActivityType, { label: string; tone: string }> = {
  status_changed: {
    label: 'Status updated',
    tone: 'bg-sky-500/10 text-sky-200 ring-sky-300/30',
  },
  new_content: {
    label: 'New content',
    tone: 'bg-emerald-500/10 text-emerald-200 ring-emerald-300/30',
  },
  comment_added: {
    label: 'Comment',
    tone: 'bg-violet-500/10 text-violet-200 ring-violet-300/30',
  },
  asset_uploaded: {
    label: 'Asset',
    tone: 'bg-amber-500/10 text-amber-200 ring-amber-300/30',
  },
}

const now = new Date('2026-04-22T12:00:00')

const isSameWeek = (dateString: string) => {
  const date = new Date(dateString)
  const day = now.getDay()
  const mondayOffset = day === 0 ? -6 : 1 - day
  const startOfWeek = new Date(now)
  startOfWeek.setDate(now.getDate() + mondayOffset)
  startOfWeek.setHours(0, 0, 0, 0)

  const endOfWeek = new Date(startOfWeek)
  endOfWeek.setDate(startOfWeek.getDate() + 6)
  endOfWeek.setHours(23, 59, 59, 999)

  return date >= startOfWeek && date <= endOfWeek
}

const isSameMonth = (dateString: string) => {
  const date = new Date(dateString)
  return (
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear()
  )
}

const getDaysOverdue = (dueDate: string) => {
  const date = new Date(dueDate)
  const diff = now.getTime() - date.getTime()
  const day = 1000 * 60 * 60 * 24
  return Math.max(1, Math.floor(diff / day))
}

function DashboardPage() {
  if (dashboardState === 'loading') {
    return (
      <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
        <div className="mx-auto grid w-full max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={String(index)}
              className="h-28 animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]"
            />
          ))}
        </div>
      </main>
    )
  }

  if (dashboardState === 'error') {
    return (
      <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-3xl rounded-2xl border border-red-400/30 bg-red-500/10 p-6 text-red-100">
          <h1 className="text-xl font-semibold">Unable to load dashboard</h1>
          <p className="mt-2 text-sm text-red-100/90">
            Please refresh or try again in a moment.
          </p>
        </div>
      </main>
    )
  }

  if (dashboardState === 'empty') {
    return (
      <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-4xl rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-zinc-200">
          <h1 className="text-xl font-semibold text-white">No content yet</h1>
          <p className="mt-2 text-sm text-zinc-300">
            Start by adding your first content idea to see workflow metrics
            here.
          </p>
        </div>
      </main>
    )
  }

  const totalContentThisMonth = contentItems.filter((item) =>
    isSameMonth(item.dueDate),
  ).length
  const publishedThisWeek = recentPublishedItems.filter((item) =>
    isSameWeek(item.publishedDate),
  ).length
  const publishedThisMonth = recentPublishedItems.filter((item) =>
    isSameMonth(item.publishedDate),
  ).length

  const overdueItems = contentItems.filter(
    (item) => new Date(item.dueDate) < now && item.status !== 'published',
  )

  const statusCounts = statusOrder.map((status) => {
    const count = contentItems.filter((item) => item.status === status).length
    return {
      status,
      count,
      percentage:
        contentItems.length > 0
          ? Math.round((count / contentItems.length) * 100)
          : 0,
    }
  })

  const summaryCards = [
    {
      id: 'total-month',
      label: 'Total content this month',
      value: totalContentThisMonth,
      helper: 'Items tracked in April',
    },
    {
      id: 'published-week',
      label: 'Published this week',
      value: publishedThisWeek,
      helper: 'Shipped this week',
    },
    {
      id: 'overdue',
      label: 'Overdue content',
      value: overdueItems.length,
      helper: 'Needs immediate action',
      urgent: true,
    },
    {
      id: 'upcoming',
      label: 'Scheduled upcoming',
      value: upcomingSchedule.length,
      helper: 'Queued to publish next',
    },
  ]

  return (
    <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl rounded-[28px] border border-white/10 bg-zinc-950/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur sm:p-8">
        <header className="border-b border-white/10 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
              Creator control center
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
              Content operations dashboard
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Monitor workflow bottlenecks, overdue tasks, and publishing
              momentum in one place.
            </p>
          </div>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <article
              key={card.id}
              className={`rounded-2xl border p-4 ${
                card.urgent
                  ? 'border-red-400/40 bg-red-500/10'
                  : 'border-white/10 bg-white/[0.03]'
              }`}
            >
              <p
                className={`text-xs uppercase tracking-[0.2em] ${
                  card.urgent ? 'text-red-200' : 'text-zinc-500'
                }`}
              >
                {card.label}
              </p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {card.value}
              </p>
              <p
                className={`mt-1 text-sm ${
                  card.urgent ? 'text-red-100/90' : 'text-zinc-400'
                }`}
              >
                {card.helper}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">
                Content by status
              </h2>
              <p className="text-xs text-zinc-400">
                {contentItems.length} total items
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {statusCounts.map((item) => (
                <div
                  key={item.status}
                  className="rounded-xl border border-white/10 p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-zinc-200">
                      {statusConfig[item.status].label}
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {item.count}
                    </p>
                  </div>

                  <div className="mt-2 h-2 rounded-full bg-zinc-800">
                    <div
                      className={`h-2 rounded-full ${statusConfig[item.status].accent}`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-zinc-500">
                    {item.percentage}% of pipeline
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-base font-semibold text-white">
              Published content summary
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                  This week
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {publishedThisWeek}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                  This month
                </p>
                <p className="mt-2 text-2xl font-semibold text-white">
                  {publishedThisMonth}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {recentPublishedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-100">
                      {item.title}
                    </p>
                    <p className="text-xs text-zinc-400">{item.platform}</p>
                  </div>
                  <p className="text-xs text-zinc-400">{item.publishedDate}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="mt-6 rounded-2xl border border-red-400/30 bg-red-500/10">
          <div className="flex items-center justify-between border-b border-red-300/20 px-4 py-3 sm:px-5">
            <h2 className="text-base font-semibold text-red-100">
              Overdue content
            </h2>
            <p className="text-xs uppercase tracking-[0.16em] text-red-200/80">
              Needs attention
            </p>
          </div>

          {overdueItems.length === 0 ? (
            <p className="px-4 py-4 text-sm text-red-50 sm:px-5">
              No overdue content. Your pipeline is on schedule.
            </p>
          ) : (
            <div className="divide-y divide-red-300/20">
              {overdueItems.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-2 px-4 py-4 text-sm sm:grid-cols-[minmax(0,1.4fr)_minmax(0,0.7fr)_minmax(0,0.7fr)_minmax(0,0.8fr)_auto] sm:items-center sm:gap-4 sm:px-5"
                >
                  <p className="font-medium text-red-50">{item.title}</p>
                  <p className="text-red-100/90">{item.platform}</p>
                  <p className="text-red-100/80">{item.assignee}</p>
                  <p className="text-red-100/90">{item.dueDate}</p>
                  <p className="rounded-full bg-red-600/20 px-2 py-0.5 text-xs text-red-100">
                    {getDaysOverdue(item.dueDate)}d overdue · {item.status}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">
                Upcoming schedule preview
              </h2>
              <p className="text-xs text-zinc-500">Next 7 days</p>
            </div>

            <div className="mt-4 space-y-3">
              {upcomingSchedule.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)_auto_auto] sm:items-center"
                >
                  <p className="font-medium text-zinc-100">{item.title}</p>
                  <p className="text-sm text-zinc-400">{item.platform}</p>
                  <p className="text-sm text-zinc-400">{item.publishDate}</p>
                  <p className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-100">
                    {item.status}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <h2 className="text-base font-semibold text-white">
              Recent activity
            </h2>

            <div className="mt-4 space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ring-1 ${activityConfig[activity.type].tone}`}
                    >
                      {activityConfig[activity.type].label}
                    </span>
                    <p className="text-xs text-zinc-500">{activity.time}</p>
                  </div>
                  <p className="mt-2 text-sm text-zinc-200">
                    {activity.message}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </main>
  )
}
