import type { ReactNode } from 'react'

import { RootShell } from '@/components/RootShell'
import { siteMetadata } from '@/lib/seo'

// Root layout for the PL version.
export const metadata = siteMetadata('pl')

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="pl">{children}</RootShell>
}
