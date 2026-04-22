import { createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { createPortal } from 'react-dom'

import { Button } from '../components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'

export const Route = createFileRoute('/content-ideas')({
  component: ContentIdeasPage,
  head: () => ({
    meta: [
      {
        title: 'Content Ideas | Content Management',
      },
    ],
  }),
})

type IdeaStatus = 'backlog' | 'selected' | 'discarded'
type Platform =
  | 'Instagram'
  | 'TikTok'
  | 'YouTube'
  | 'LinkedIn'
  | 'X'
  | 'Newsletter'
type ContentPillar =
  | 'Audience Growth'
  | 'Personal Brand'
  | 'Education'
  | 'Behind the Scenes'
  | 'Case Studies'
  | 'Product Marketing'

type ContentIdeasState = 'ready' | 'loading' | 'error' | 'empty'

type ContentIdea = {
  id: string
  title: string
  description: string
  contentPillar: ContentPillar
  targetPlatform: Platform
  tags: string[]
  status: IdeaStatus
  createdBy: string
  createdDate: string
  updatedAt?: string
  notes: string
  proposedHook: string
  objective: string
  targetAudience: string
  references: string[]
}

type QuickAddForm = {
  title: string
  description: string
  contentPillar: ContentPillar
  targetPlatform: Platform
  tags: string
}

type FilterState = {
  search: string
  platform: 'all' | Platform
  contentPillar: 'all' | ContentPillar
  status: 'all' | IdeaStatus
  tag: 'all' | string
}

type SummaryCard = {
  id: string
  label: string
  value: number
  helper: string
}

const contentIdeasState: ContentIdeasState = 'ready'

const contentIdeasSeed: ContentIdea[] = [
  {
    id: 'idea-001',
    title: 'Why creators burn out from posting too often',
    description:
      'Break down the difference between being consistent and being constantly online, with a practical weekly rhythm.',
    contentPillar: 'Education',
    targetPlatform: 'Instagram',
    tags: ['burnout', 'workflow', 'creator habits'],
    status: 'backlog',
    createdBy: 'Anna',
    createdDate: '2026-04-16',
    updatedAt: '2026-04-21',
    notes:
      'Could work as a carousel first, then turn into a founder-style talking reel for repurposing.',
    proposedHook:
      'You do not need to post every day to grow. You need a system you can survive.',
    objective: 'Help solo creators adopt a more sustainable cadence.',
    targetAudience:
      'Solo creators building a personal brand while balancing client work.',
    references: [
      'https://www.youtube.com/watch?v=example-burnout-system',
      'https://www.notion.so/example-creator-workflow',
    ],
  },
  {
    id: 'idea-002',
    title: 'A founder desk setup that actually improves output',
    description:
      'A practical setup tour focused on reducing friction for filming, writing, and reviewing content every week.',
    contentPillar: 'Behind the Scenes',
    targetPlatform: 'YouTube',
    tags: ['setup', 'behind the scenes', 'creator desk'],
    status: 'selected',
    createdBy: 'Maya',
    createdDate: '2026-04-12',
    updatedAt: '2026-04-22',
    notes:
      'Can spin this into three clips: lighting, mic setup, and workflow on the laptop.',
    proposedHook:
      'Most desk setup videos chase aesthetics. This one is about making content faster.',
    objective: 'Show a credible creator process with tactical value.',
    targetAudience:
      'Personal branding creators upgrading from casual posting to a repeatable content system.',
    references: ['https://www.youtube.com/watch?v=example-desk-setup'],
  },
  {
    id: 'idea-003',
    title: '3 post formats that still work on LinkedIn in 2026',
    description:
      'Share proven content structures for personal brand creators who want clarity instead of trend chasing.',
    contentPillar: 'Audience Growth',
    targetPlatform: 'LinkedIn',
    tags: ['linkedin', 'formats', 'distribution'],
    status: 'selected',
    createdBy: 'Jordan',
    createdDate: '2026-04-09',
    notes:
      'Should include one list post, one story post, and one point-of-view post with examples.',
    proposedHook:
      'If LinkedIn feels noisy right now, simplify to these three formats.',
    objective: 'Position the brand as practical and platform-aware.',
    targetAudience:
      'Consultants, founders, and small teams growing through thought leadership.',
    references: ['https://www.linkedin.com/posts/example-content-format'],
  },
  {
    id: 'idea-004',
    title: 'What I would never outsource too early as a creator',
    description:
      'Opinion-led post about the parts of content creation that build your voice and should stay close to the founder.',
    contentPillar: 'Personal Brand',
    targetPlatform: 'X',
    tags: ['opinion', 'personal brand', 'delegation'],
    status: 'backlog',
    createdBy: 'Anna',
    createdDate: '2026-04-20',
    notes: 'Could later become a thread, then expand into a newsletter essay.',
    proposedHook:
      'Delegating too early can make your content technically better and strategically worse.',
    objective: 'Reinforce a point of view on authentic personal-brand systems.',
    targetAudience:
      'Early-stage creators and founder-led teams hiring support for the first time.',
    references: ['https://x.com/example/status/123456789'],
  },
  {
    id: 'idea-005',
    title: 'Weekly planning template for a 2-person content team',
    description:
      'A walkthrough of how a tiny team can move from ideas to production without a heavy project-management process.',
    contentPillar: 'Case Studies',
    targetPlatform: 'Newsletter',
    tags: ['team workflow', 'template', 'planning'],
    status: 'discarded',
    createdBy: 'Sam',
    createdDate: '2026-04-07',
    updatedAt: '2026-04-10',
    notes:
      'Discarded for now because it overlaps too much with an upcoming workflow guide.',
    proposedHook:
      'You do not need a 12-step production system to ship content as a tiny team.',
    objective: 'Offer a transparent operating model for lean teams.',
    targetAudience: 'Small internal marketing teams with limited bandwidth.',
    references: ['https://www.notion.so/example-small-team-planning'],
  },
  {
    id: 'idea-006',
    title: 'How to turn one client lesson into a week of posts',
    description:
      'Teach creators how to capture lessons from delivery work and repurpose them into audience-building content.',
    contentPillar: 'Product Marketing',
    targetPlatform: 'TikTok',
    tags: ['repurposing', 'client work', 'content engine'],
    status: 'backlog',
    createdBy: 'Maya',
    createdDate: '2026-04-18',
    notes:
      'Good candidate for a short talking-head video with on-screen bullets.',
    proposedHook:
      'Your best content ideas are usually hiding inside client conversations.',
    objective: 'Connect service delivery with a smarter content engine.',
    targetAudience:
      'Freelancers and service founders creating content from real-world work.',
    references: ['https://www.youtube.com/watch?v=example-client-content'],
  },
]

const statusConfig: Record<
  IdeaStatus,
  {
    label: string
    tone: string
    badge: string
  }
> = {
  backlog: {
    label: 'Backlog',
    tone: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-100',
    badge: 'bg-cyan-300',
  },
  selected: {
    label: 'Selected',
    tone: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100',
    badge: 'bg-emerald-300',
  },
  discarded: {
    label: 'Discarded',
    tone: 'border-zinc-500/30 bg-zinc-500/10 text-zinc-200',
    badge: 'bg-zinc-400',
  },
}

const platformOptions: Platform[] = [
  'Instagram',
  'TikTok',
  'YouTube',
  'LinkedIn',
  'X',
  'Newsletter',
]

const pillarOptions: ContentPillar[] = [
  'Audience Growth',
  'Personal Brand',
  'Education',
  'Behind the Scenes',
  'Case Studies',
  'Product Marketing',
]

const statusOptions: IdeaStatus[] = ['backlog', 'selected', 'discarded']

const initialQuickAddForm: QuickAddForm = {
  title: '',
  description: '',
  contentPillar: 'Education',
  targetPlatform: 'Instagram',
  tags: '',
}

const initialFilters: FilterState = {
  search: '',
  platform: 'all',
  contentPillar: 'all',
  status: 'all',
  tag: 'all',
}

const sampleDataShape = `type ContentIdea = {
  id: string
  title: string
  description: string
  contentPillar: ContentPillar
  targetPlatform: Platform
  tags: string[]
  status: 'backlog' | 'selected' | 'discarded'
  createdBy: string
  createdDate: string
  updatedAt?: string
  notes: string
  proposedHook: string
  objective: string
  targetAudience: string
  references: string[]
}`

function ContentIdeasPage() {
  const [ideas, setIdeas] = useState(contentIdeasSeed)
  const [filters, setFilters] = useState<FilterState>(initialFilters)
  const [quickAddOpen, setQuickAddOpen] = useState(false)
  const [ideaDialogOpen, setIdeaDialogOpen] = useState(false)
  const [quickAddForm, setQuickAddForm] =
    useState<QuickAddForm>(initialQuickAddForm)
  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(
    contentIdeasSeed[0]?.id ?? null,
  )

  const uniqueTags = useMemo(() => {
    return Array.from(new Set(ideas.flatMap((idea) => idea.tags))).sort(
      (a, b) => a.localeCompare(b),
    )
  }, [ideas])

  const filteredIdeas = useMemo(() => {
    const searchTerm = filters.search.trim().toLowerCase()

    return ideas.filter((idea) => {
      const matchesSearch =
        searchTerm.length === 0 ||
        [idea.title, idea.description, idea.notes, idea.proposedHook]
          .join(' ')
          .toLowerCase()
          .includes(searchTerm)

      const matchesPlatform =
        filters.platform === 'all' || idea.targetPlatform === filters.platform
      const matchesPillar =
        filters.contentPillar === 'all' ||
        idea.contentPillar === filters.contentPillar
      const matchesStatus =
        filters.status === 'all' || idea.status === filters.status
      const matchesTag =
        filters.tag === 'all' || idea.tags.includes(filters.tag)

      return (
        matchesSearch &&
        matchesPlatform &&
        matchesPillar &&
        matchesStatus &&
        matchesTag
      )
    })
  }, [filters, ideas])

  let selectedIdea = ideas[0]

  const selectedFilteredIdea = filteredIdeas.find(
    (idea) => idea.id === selectedIdeaId,
  )
  const selectedAnyIdea = ideas.find((idea) => idea.id === selectedIdeaId)

  if (selectedFilteredIdea) {
    selectedIdea = selectedFilteredIdea
  } else if (selectedAnyIdea) {
    selectedIdea = selectedAnyIdea
  }

  const summaryCards: SummaryCard[] = [
    {
      id: 'total',
      label: 'Total ideas',
      value: ideas.length,
      helper: 'Raw concepts captured so far',
    },
    {
      id: 'backlog',
      label: 'Backlog ideas',
      value: ideas.filter((idea) => idea.status === 'backlog').length,
      helper: 'Still being explored',
    },
    {
      id: 'selected',
      label: 'Selected ideas',
      value: ideas.filter((idea) => idea.status === 'selected').length,
      helper: 'Ready for content planning',
    },
    {
      id: 'discarded',
      label: 'Discarded ideas',
      value: ideas.filter((idea) => idea.status === 'discarded').length,
      helper: 'Archived for later review',
    },
  ]

  if (contentIdeasState === 'loading') {
    return <ContentIdeasLoadingState />
  }

  if (contentIdeasState === 'error') {
    return <ContentIdeasErrorState />
  }

  if (contentIdeasState === 'empty' || ideas.length === 0) {
    return <ContentIdeasEmptyState />
  }

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== 'all' && value !== '',
  )

  return (
    <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl rounded-[30px] border border-white/10 bg-zinc-950/75 p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur sm:p-7">
        <header className="border-b border-white/10 pb-6">
          <ContentIdeasHeader
            quickAddOpen={quickAddOpen}
            onToggleQuickAdd={() => setQuickAddOpen((current) => !current)}
            onOpenQuickAdd={() => setQuickAddOpen(true)}
          />
        </header>

        <IdeaSummaryCards cards={summaryCards} />

        {quickAddOpen ? (
          <IdeaQuickAddPanel
            form={quickAddForm}
            onSubmit={handleQuickAddSubmit}
            onCancel={() => {
              setQuickAddForm(initialQuickAddForm)
              setQuickAddOpen(false)
            }}
            onFieldChange={(field, value) =>
              setQuickAddForm((current) => ({
                ...current,
                [field]: value,
              }))
            }
          />
        ) : null}

        <section className="mt-6 grid gap-4">
          <div className="space-y-4">
            <IdeaFiltersBar
              filters={filters}
              uniqueTags={uniqueTags}
              visibleIdeasCount={filteredIdeas.length}
              totalIdeasCount={ideas.length}
              onReset={() => setFilters(initialFilters)}
              onSearchChange={(search) =>
                setFilters((current) => ({
                  ...current,
                  search,
                }))
              }
              onPlatformChange={(platform) =>
                setFilters((current) => ({
                  ...current,
                  platform,
                }))
              }
              onPillarChange={(contentPillar) =>
                setFilters((current) => ({
                  ...current,
                  contentPillar,
                }))
              }
              onStatusChange={(status) =>
                setFilters((current) => ({
                  ...current,
                  status,
                }))
              }
              onTagChange={(tag) =>
                setFilters((current) => ({
                  ...current,
                  tag,
                }))
              }
            />

            <IdeaList
              ideas={filteredIdeas}
              selectedIdeaId={selectedIdea.id}
              hasActiveFilters={hasActiveFilters}
              onClearFilters={() => setFilters(initialFilters)}
              onOpenIdea={(ideaId) => {
                setSelectedIdeaId(ideaId)
                setIdeaDialogOpen(true)
              }}
              onSelectTag={(tag) =>
                setFilters((current) => ({
                  ...current,
                  tag,
                }))
              }
            />

            <ImplementationNotesCard dataShapeSnippet={sampleDataShape} />
          </div>
        </section>

        {ideaDialogOpen ? (
          <IdeaDetailDialog
            idea={selectedIdea}
            onClose={() => setIdeaDialogOpen(false)}
            onEdit={() => {
              setQuickAddForm(convertIdeaToForm(selectedIdea))
              setQuickAddOpen(true)
              setIdeaDialogOpen(false)
            }}
            onDuplicate={() => duplicateIdea(selectedIdea.id)}
            onCycleStatus={() => cycleIdeaStatus(selectedIdea.id)}
            onDelete={() => {
              deleteIdea(selectedIdea.id)
              setIdeaDialogOpen(false)
            }}
          />
        ) : null}
      </div>
    </main>
  )

  function handleQuickAddSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!quickAddForm.title.trim()) {
      return
    }

    const nextIdea: ContentIdea = {
      id: `idea-${Date.now()}`,
      title: quickAddForm.title.trim(),
      description:
        quickAddForm.description.trim() ||
        'Freshly captured idea waiting for more detail.',
      contentPillar: quickAddForm.contentPillar,
      targetPlatform: quickAddForm.targetPlatform,
      tags: parseTags(quickAddForm.tags),
      status: 'backlog',
      createdBy: 'Anna',
      createdDate: new Date().toISOString().slice(0, 10),
      notes:
        'Newly captured through quick add. Refine the angle when it is ready for planning.',
      proposedHook: 'Draft a stronger opening line once the idea is selected.',
      objective: 'Capture and preserve a promising idea before it gets lost.',
      targetAudience: 'Creators reviewing the backlog during planning.',
      references: [],
    }

    setIdeas((current) => [nextIdea, ...current])
    setSelectedIdeaId(nextIdea.id)
    setQuickAddForm(initialQuickAddForm)
    setQuickAddOpen(false)
  }

  function cycleIdeaStatus(ideaId: string) {
    setIdeas((current) =>
      current.map((idea) => {
        if (idea.id !== ideaId) {
          return idea
        }

        const nextStatus =
          idea.status === 'backlog'
            ? 'selected'
            : idea.status === 'selected'
              ? 'discarded'
              : 'backlog'

        return {
          ...idea,
          status: nextStatus,
          updatedAt: new Date().toISOString().slice(0, 10),
        }
      }),
    )
  }

  function duplicateIdea(ideaId: string) {
    const sourceIdea = ideas.find((idea) => idea.id === ideaId)

    if (!sourceIdea) {
      return
    }

    const duplicatedIdea: ContentIdea = {
      ...sourceIdea,
      id: `idea-${Date.now()}`,
      title: `${sourceIdea.title} Copy`,
      createdDate: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
      status: 'backlog',
    }

    setIdeas((current) => [duplicatedIdea, ...current])
    setSelectedIdeaId(duplicatedIdea.id)
  }

  function deleteIdea(ideaId: string) {
    setIdeas((current) => current.filter((idea) => idea.id !== ideaId))

    if (selectedIdeaId === ideaId) {
      const nextIdea = ideas.find((idea) => idea.id !== ideaId)
      setSelectedIdeaId(nextIdea?.id ?? null)
    }
  }
}

function ContentIdeasHeader({
  quickAddOpen,
  onToggleQuickAdd,
  onOpenQuickAdd,
}: {
  quickAddOpen: boolean
  onToggleQuickAdd: () => void
  onOpenQuickAdd: () => void
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
          Idea capture workspace
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Content Ideas
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-400">
          Capture, organize, and refine raw ideas before they become real
          content in your production pipeline.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          variant="outline"
          className="w-full sm:w-auto"
          onClick={onToggleQuickAdd}
        >
          {quickAddOpen ? 'Hide Quick Add' : 'Quick Capture'}
        </Button>
        <Button className="w-full sm:w-auto" onClick={onOpenQuickAdd}>
          Add Idea
        </Button>
      </div>
    </div>
  )
}

function IdeaSummaryCards({ cards }: { cards: SummaryCard[] }) {
  return (
    <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.id}
          className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {card.label}
          </p>
          <p className="mt-3 text-3xl font-semibold text-white">{card.value}</p>
          <p className="mt-1 text-sm text-zinc-400">{card.helper}</p>
        </article>
      ))}
    </section>
  )
}

function IdeaQuickAddPanel({
  form,
  onSubmit,
  onCancel,
  onFieldChange,
}: {
  form: QuickAddForm
  onSubmit: React.FormEventHandler<HTMLFormElement>
  onCancel: () => void
  onFieldChange: (field: keyof QuickAddForm, value: string) => void
}) {
  return (
    <section className="mt-6 rounded-[28px] border border-cyan-400/20 bg-[linear-gradient(135deg,rgba(34,211,238,0.12),rgba(255,255,255,0.03))] p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-100/75">
            Quick add experience
          </p>
          <h2 className="mt-2 text-xl font-semibold text-white">
            Capture an idea before it disappears
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-300">
            Only the title is required. Everything else can stay lightweight
            until the idea is worth refining.
          </p>
        </div>
        <p className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          Future-ready for import or voice capture
        </p>
      </div>

      <form className="mt-5 grid gap-4 lg:grid-cols-2" onSubmit={onSubmit}>
        <div className="lg:col-span-2">
          <Label htmlFor="idea-title">Idea title</Label>
          <Input
            id="idea-title"
            value={form.title}
            onChange={(event) => onFieldChange('title', event.target.value)}
            placeholder="Example: The weekly reset routine I use before content planning"
          />
        </div>

        <div className="lg:col-span-2">
          <Label htmlFor="idea-description">Description</Label>
          <textarea
            id="idea-description"
            value={form.description}
            onChange={(event) =>
              onFieldChange('description', event.target.value)
            }
            placeholder="Add a short angle, context, or reminder for later"
            className="mt-2 min-h-28 w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-sm text-zinc-50 outline-none transition-colors placeholder:text-zinc-500 focus:border-white/20 focus:ring-2 focus:ring-white/20"
          />
        </div>

        <SelectField
          id="idea-platform"
          label="Target platform"
          value={form.targetPlatform}
          onChange={(event) =>
            onFieldChange('targetPlatform', event.target.value)
          }
        >
          {platformOptions.map((platform) => (
            <option key={platform} value={platform}>
              {platform}
            </option>
          ))}
        </SelectField>

        <SelectField
          id="idea-pillar"
          label="Content pillar"
          value={form.contentPillar}
          onChange={(event) =>
            onFieldChange('contentPillar', event.target.value)
          }
        >
          {pillarOptions.map((pillar) => (
            <option key={pillar} value={pillar}>
              {pillar}
            </option>
          ))}
        </SelectField>

        <div className="lg:col-span-2">
          <Label htmlFor="idea-tags">Tags</Label>
          <Input
            id="idea-tags"
            value={form.tags}
            onChange={(event) => onFieldChange('tags', event.target.value)}
            placeholder="workflow, hook, case study"
          />
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-400">
            Ideas start in backlog and can be promoted to selected later.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              type="button"
              variant="ghost"
              className="w-full sm:w-auto"
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button type="submit" className="w-full sm:w-auto">
              Save Idea
            </Button>
          </div>
        </div>
      </form>
    </section>
  )
}

function IdeaFiltersBar({
  filters,
  uniqueTags,
  visibleIdeasCount,
  totalIdeasCount,
  onReset,
  onSearchChange,
  onPlatformChange,
  onPillarChange,
  onStatusChange,
  onTagChange,
}: {
  filters: FilterState
  uniqueTags: string[]
  visibleIdeasCount: number
  totalIdeasCount: number
  onReset: () => void
  onSearchChange: (search: string) => void
  onPlatformChange: (platform: FilterState['platform']) => void
  onPillarChange: (contentPillar: FilterState['contentPillar']) => void
  onStatusChange: (status: FilterState['status']) => void
  onTagChange: (tag: string) => void
}) {
  return (
    <Card className="rounded-[28px] border-white/10 bg-white/[0.03]">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl">Search and organize</CardTitle>
        <CardDescription>
          Filter by platform, pillar, status, or tags to keep the idea library
          useful as it grows.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <Label htmlFor="search-ideas">Search</Label>
          <div className="relative mt-2">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
              <SearchIcon />
            </span>
            <Input
              id="search-ideas"
              value={filters.search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search by title, hook, or keyword"
              className="pl-10"
            />
          </div>
        </div>

        <SelectField
          id="filter-platform"
          label="Platform"
          value={filters.platform}
          onChange={(event) =>
            onPlatformChange(event.target.value as FilterState['platform'])
          }
        >
          <option value="all">All platforms</option>
          {platformOptions.map((platform) => (
            <option key={platform} value={platform}>
              {platform}
            </option>
          ))}
        </SelectField>

        <SelectField
          id="filter-pillar"
          label="Content pillar"
          value={filters.contentPillar}
          onChange={(event) =>
            onPillarChange(event.target.value as FilterState['contentPillar'])
          }
        >
          <option value="all">All pillars</option>
          {pillarOptions.map((pillar) => (
            <option key={pillar} value={pillar}>
              {pillar}
            </option>
          ))}
        </SelectField>

        <SelectField
          id="filter-status"
          label="Status"
          value={filters.status}
          onChange={(event) =>
            onStatusChange(event.target.value as FilterState['status'])
          }
        >
          <option value="all">All statuses</option>
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {statusConfig[status].label}
            </option>
          ))}
        </SelectField>

        <SelectField
          id="filter-tag"
          label="Tags"
          value={filters.tag}
          onChange={(event) => onTagChange(event.target.value)}
        >
          <option value="all">All tags</option>
          {uniqueTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </SelectField>

        <div className="lg:col-span-2 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-zinc-400">
            {visibleIdeasCount} of {totalIdeasCount} ideas visible
          </p>
          <Button
            variant="ghost"
            className="w-full sm:w-auto"
            onClick={onReset}
          >
            Reset Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function IdeaList({
  ideas,
  selectedIdeaId,
  hasActiveFilters,
  onClearFilters,
  onOpenIdea,
  onSelectTag,
}: {
  ideas: ContentIdea[]
  selectedIdeaId: string
  hasActiveFilters: boolean
  onClearFilters: () => void
  onOpenIdea: (ideaId: string) => void
  onSelectTag: (tag: string) => void
}) {
  return (
    <Card className="rounded-[28px] border-white/10 bg-white/[0.03]">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-xl">Idea list</CardTitle>
            <CardDescription>
              MVP-friendly list structure that can expand into board view later.
            </CardDescription>
          </div>
          <p className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs uppercase tracking-[0.18em] text-zinc-400">
            Scalable list view
          </p>
        </div>
      </CardHeader>
      <CardContent>
        {ideas.length === 0 ? (
          <NoSearchResultsState
            hasActiveFilters={hasActiveFilters}
            onClearFilters={onClearFilters}
          />
        ) : (
          <div className="space-y-3">
            {ideas.map((idea) => (
              <IdeaListItem
                key={idea.id}
                idea={idea}
                isSelected={selectedIdeaId === idea.id}
                onOpenDetail={() => onOpenIdea(idea.id)}
                onSelectTag={onSelectTag}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function IdeaListItem({
  idea,
  isSelected,
  onOpenDetail,
  onSelectTag,
}: {
  idea: ContentIdea
  isSelected: boolean
  onOpenDetail: () => void
  onSelectTag: (tag: string) => void
}) {
  return (
    <article
      className={`rounded-[24px] border p-4 transition-colors ${
        isSelected
          ? 'border-cyan-300/35 bg-cyan-500/10'
          : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.04]'
      }`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-left text-lg font-semibold text-white">
                {idea.title}
              </p>
              <IdeaStatusBadge status={idea.status} />
            </div>
            <p className="mt-2 max-w-3xl overflow-hidden text-sm leading-6 text-zinc-300 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
              {idea.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button className="h-9 w-auto px-3" onClick={onOpenDetail}>
              Open Idea
            </Button>
          </div>
        </div>

        <div className="grid gap-3 text-sm text-zinc-300 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,0.8fr)_minmax(0,0.8fr)]">
          <InfoCell label="Content pillar" value={idea.contentPillar} />
          <InfoCell label="Target platform" value={idea.targetPlatform} />
          <InfoCell label="Created by" value={idea.createdBy} />
          <InfoCell label="Created date" value={formatDate(idea.createdDate)} />
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {idea.tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectTag(tag)}
                className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:bg-white/[0.08]"
              >
                #{tag}
              </button>
            ))}
          </div>

          <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">
            Manage all actions in dialog
          </p>
        </div>
      </div>
    </article>
  )
}

function IdeaStatusBadge({ status }: { status: IdeaStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-xs font-medium ${statusConfig[status].tone}`}
    >
      <span className={`h-2 w-2 rounded-full ${statusConfig[status].badge}`} />
      {statusConfig[status].label}
    </span>
  )
}

function ImplementationNotesCard({
  dataShapeSnippet,
}: {
  dataShapeSnippet: string
}) {
  return (
    <Card className="rounded-[28px] border-white/10 bg-white/[0.03]">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl">Implementation notes</CardTitle>
        <CardDescription>
          Recommended structure, reusable components, and a sample frontend data
          shape for this module.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <SuggestionGroup
          title="Page layout structure"
          items={[
            'Header with title, subtitle, and Add Idea CTA',
            'Summary metrics row for total, backlog, selected, and discarded ideas',
            'Search and filter surface above the list for practical organization',
            'Primary idea list on the left with scalable row actions',
            'Detail workspace on the right that can later become a drawer or full page',
          ]}
        />
        <SuggestionGroup
          title="Good component naming"
          items={[
            'ContentIdeasHeader',
            'IdeaSummaryCards',
            'IdeaFiltersBar',
            'IdeaList',
            'IdeaListItem',
            'IdeaStatusBadge',
            'IdeaQuickAddPanel',
            'IdeaDetailPanel',
          ]}
        />
        <SuggestionGroup
          title="Reusable structures"
          items={[
            'A shared filter-bar pattern for ideas, contents, and assets',
            'A list-row layout that can also render as cards on smaller screens',
            'A status badge helper so statuses stay consistent across modules',
            'A right-side detail panel pattern for fast review without navigation',
          ]}
        />
        <div>
          <p className="text-sm font-medium text-white">
            Sample dummy data shape
          </p>
          <pre className="mt-3 overflow-x-auto rounded-2xl border border-white/10 bg-black/20 p-4 text-xs leading-6 text-zinc-300">
            <code>{dataShapeSnippet}</code>
          </pre>
        </div>
      </CardContent>
    </Card>
  )
}

function IdeaDetailDialog({
  idea,
  onClose,
  onEdit,
  onDuplicate,
  onCycleStatus,
  onDelete,
}: {
  idea: ContentIdea
  onClose: () => void
  onEdit: () => void
  onDuplicate: () => void
  onCycleStatus: () => void
  onDelete: () => void
}) {
  if (typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div className="fixed inset-0 z-[120]">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 flex min-h-full items-start justify-center overflow-y-auto p-4 sm:p-6">
        <div
          role="dialog"
          aria-modal="true"
          className="my-4 w-full max-w-4xl rounded-[28px] border border-white/15 bg-zinc-900 p-5 text-zinc-50 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)] sm:my-8 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                Idea detail dialog
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">
                {idea.title}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <IdeaStatusBadge status={idea.status} />
              <Button
                variant="ghost"
                className="h-9 w-auto px-3"
                onClick={onClose}
              >
                Close
              </Button>
            </div>
          </div>

          <div className="mt-5 space-y-5">
            <div className="rounded-[24px] border border-white/10 bg-black/10 p-4">
              <p className="text-sm leading-7 text-zinc-300">
                {idea.description}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <DetailTile label="Target platform" value={idea.targetPlatform} />
              <DetailTile label="Content pillar" value={idea.contentPillar} />
              <DetailTile label="Created by" value={idea.createdBy} />
              <DetailTile
                label="Created at"
                value={formatDate(idea.createdDate)}
              />
              <DetailTile
                label="Updated at"
                value={
                  idea.updatedAt ? formatDate(idea.updatedAt) : 'No updates yet'
                }
              />
              <DetailTile label="Target audience" value={idea.targetAudience} />
            </div>

            <DetailBlock title="Notes / angle" content={idea.notes} />
            <DetailBlock title="Proposed hook" content={idea.proposedHook} />
            <DetailBlock title="Objective" content={idea.objective} />

            <div>
              <p className="text-sm font-medium text-white">Tags</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {idea.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-white">
                References / inspiration
              </p>
              <div className="mt-3 space-y-2">
                {idea.references.map((reference) => (
                  <a
                    key={reference}
                    href={reference}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-2xl border border-white/10 bg-white/[0.02] px-3 py-3 text-sm text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    {reference}
                  </a>
                ))}
              </div>
            </div>

            <div className="grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-2 lg:grid-cols-3">
              <Button className="w-full">Convert to Content</Button>
              <Button variant="outline" onClick={onCycleStatus}>
                Change Status
              </Button>
              <Button variant="ghost" onClick={onEdit}>
                Edit Idea
              </Button>
              <Button variant="ghost" onClick={onDuplicate}>
                Duplicate
              </Button>
              <Button
                variant="ghost"
                className="text-red-200"
                onClick={onDelete}
              >
                Delete Idea
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function ContentIdeasLoadingState() {
  return (
    <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-4 lg:grid-cols-[1.55fr_0.9fr]">
        <div className="space-y-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={String(index)}
              className="h-28 animate-pulse rounded-[26px] border border-white/10 bg-white/[0.03]"
            />
          ))}
        </div>
        <div className="h-[34rem] animate-pulse rounded-[28px] border border-white/10 bg-white/[0.03]" />
      </div>
    </main>
  )
}

function ContentIdeasErrorState() {
  return (
    <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl rounded-[28px] border border-red-400/30 bg-red-500/10 p-6 text-red-100">
        <p className="text-xs uppercase tracking-[0.24em] text-red-200/80">
          Content Ideas
        </p>
        <h1 className="mt-3 text-2xl font-semibold text-white">
          Unable to load ideas
        </h1>
        <p className="mt-3 text-sm leading-7 text-red-100/90">
          The ideas library could not be loaded right now. Try refreshing or
          reconnecting your data source.
        </p>
        <Button className="mt-5 w-auto" variant="outline">
          Retry
        </Button>
      </div>
    </main>
  )
}

function ContentIdeasEmptyState() {
  return (
    <main className="min-h-screen bg-transparent px-4 py-6 text-zinc-50 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl rounded-[30px] border border-white/10 bg-zinc-950/70 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.02)] backdrop-blur sm:p-8">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
              Idea capture workspace
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
              Content Ideas
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-zinc-400">
              Capture rough hooks, angles, and campaign concepts before they
              move into production.
            </p>
          </div>
          <Button className="w-full sm:w-auto">Add Idea</Button>
        </header>

        <div className="mt-8 rounded-[28px] border border-dashed border-white/15 bg-white/[0.03] px-6 py-14 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-zinc-200">
            <SparkBoardIcon />
          </div>
          <h2 className="mt-5 text-2xl font-semibold text-white">
            No ideas captured yet
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-zinc-400">
            Save rough thoughts fast, tag them by platform or pillar, and
            convert the best ones into real content when they are ready.
          </p>
          <Button className="mt-6 w-full sm:w-auto">Add your first idea</Button>
        </div>
      </div>
    </main>
  )
}

function NoSearchResultsState({
  hasActiveFilters,
  onClearFilters,
}: {
  hasActiveFilters: boolean
  onClearFilters: () => void
}) {
  return (
    <div className="rounded-[24px] border border-dashed border-white/15 bg-white/[0.02] px-5 py-12 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-zinc-200">
        <SearchSlashIcon />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-white">
        No ideas match your filters
      </h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-zinc-400">
        Try widening the platform, status, or tag filters to bring more ideas
        back into view.
      </p>
      {hasActiveFilters ? (
        <Button
          variant="outline"
          className="mt-5 w-full sm:w-auto"
          onClick={onClearFilters}
        >
          Clear filters
        </Button>
      ) : null}
    </div>
  )
}

function SelectField({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string
  label: string
  value: string
  onChange: React.ChangeEventHandler<HTMLSelectElement>
  children: React.ReactNode
}) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <select
        id={id}
        value={value}
        onChange={onChange}
        className="mt-2 h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 text-sm text-zinc-50 outline-none transition-colors focus:border-white/20 focus:ring-2 focus:ring-white/20"
      >
        {children}
      </select>
    </div>
  )
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/10 px-3 py-2.5">
      <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
        {label}
      </p>
      <p className="mt-1 text-sm text-zinc-100">{value}</p>
    </div>
  )
}

function DetailTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/10 p-3">
      <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
        {label}
      </p>
      <p className="mt-2 text-sm leading-6 text-zinc-100">{value}</p>
    </div>
  )
}

function DetailBlock({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <p className="text-sm font-medium text-white">{title}</p>
      <div className="mt-3 rounded-[22px] border border-white/10 bg-black/10 p-4">
        <p className="text-sm leading-7 text-zinc-300">{content}</p>
      </div>
    </div>
  )
}

function SuggestionGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm font-medium text-white">{title}</p>
      <ul className="mt-3 space-y-2 text-sm leading-7 text-zinc-300">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-2xl border border-white/10 bg-black/10 px-3 py-2.5"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function convertIdeaToForm(idea: ContentIdea): QuickAddForm {
  return {
    title: idea.title,
    description: idea.description,
    contentPillar: idea.contentPillar,
    targetPlatform: idea.targetPlatform,
    tags: idea.tags.join(', '),
  }
}

function parseTags(input: string) {
  return input
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function SearchIcon() {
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
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

function SearchSlashIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
      <path d="M4 4l16 16" />
    </svg>
  )
}

function SparkBoardIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-6 w-6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3v4" />
      <path d="M12 17v4" />
      <path d="M3 12h4" />
      <path d="M17 12h4" />
      <path d="m6.3 6.3 2.8 2.8" />
      <path d="m14.9 14.9 2.8 2.8" />
      <path d="m17.7 6.3-2.8 2.8" />
      <path d="m9.1 14.9-2.8 2.8" />
    </svg>
  )
}
