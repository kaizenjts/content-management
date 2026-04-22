import { createFileRoute } from '@tanstack/react-router'

import { SectionPage } from '../components/section-page'

export const Route = createFileRoute('/settings')({
  component: SettingsPage,
  head: () => ({
    meta: [
      {
        title: 'Settings | Content Management',
      },
    ],
  }),
})

function SettingsPage() {
  return (
    <SectionPage
      eyebrow="Settings"
      title="Tune your workspace"
      description="Adjust workspace preferences, notifications, and account-level settings here."
    />
  )
}
