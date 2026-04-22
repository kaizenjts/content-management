import { createFileRoute } from '@tanstack/react-router'

import { SectionPage } from '../components/section-page'

export const Route = createFileRoute('/calendar')({
  component: CalendarPage,
  head: () => ({
    meta: [
      {
        title: 'Calendar | Content Management',
      },
    ],
  }),
})

function CalendarPage() {
  return (
    <SectionPage
      eyebrow="Calendar"
      title="Plan publishing dates"
      description="Map campaigns, deadlines, and scheduled posts across your editorial calendar."
    />
  )
}
