import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { RootShell } from '@/components/RootShell'
import { ui } from '@/i18n/ui'

// Root layout for the EN version.
export const metadata: Metadata = {
  title: { default: 'NORBIL', template: '%s | NORBIL' },
  description: ui.en.siteDescription,
}

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>
}
