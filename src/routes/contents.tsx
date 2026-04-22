import { createFileRoute } from '@tanstack/react-router'

import { SectionPage } from '../components/section-page'

export const Route = createFileRoute('/contents')({
  component: ContentsPage,
  head: () => ({
    meta: [
      {
        title: 'Contents | Content Management',
      },
    ],
  }),
})

function ContentsPage() {
  return (
    <SectionPage
      eyebrow="Contents"
      title="Track active content pieces"
      description="Review drafts, assets, and production status for every piece of content in flight."
    />
  )
}
