import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { RootShell } from '@/components/RootShell'
import { getDictionary } from '@/i18n'

// Root layout for the PL version.
export const metadata: Metadata = {
  title: { default: 'NORBIL', template: '%s | NORBIL' },
  description: getDictionary('pl').meta.siteDescription,
}

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="pl">{children}</RootShell>
}
