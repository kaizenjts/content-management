import { createFileRoute } from '@tanstack/react-router'

import { SectionPage } from '../components/section-page'

export const Route = createFileRoute('/team')({
  component: TeamPage,
  head: () => ({
    meta: [
      {
        title: 'Team | Content Management',
      },
    ],
  }),
})

function TeamPage() {
  return (
    <SectionPage
      eyebrow="Team"
      title="Coordinate collaborators"
      description="Manage assignees, reviews, and responsibilities across your content team."
    />
  )
}
