import type { ReactNode } from 'react'

import { RootShell } from '@/components/RootShell'
import { siteMetadata } from '@/lib/seo'

// Root layout for the NO version.
export const metadata = siteMetadata('no')

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="no">{children}</RootShell>
}
