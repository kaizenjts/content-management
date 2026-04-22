import { createFileRoute } from '@tanstack/react-router'

import { SectionPage } from '../components/section-page'

export const Route = createFileRoute('/assets')({
  component: AssetsPage,
  head: () => ({
    meta: [
      {
        title: 'Assets | Content Management',
      },
    ],
  }),
})

function AssetsPage() {
  return (
    <SectionPage
      eyebrow="Assets"
      title="Keep media and references organized"
      description="Store imagery, clips, and supporting files alongside the content they belong to."
    />
  )
}
