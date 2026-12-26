import type { ReactNode } from 'react'

import { RootShell } from '@/components/RootShell'
import { siteMetadata } from '@/lib/seo'

// Root layout for the EN version.
export const metadata = siteMetadata('en')

export default function Layout({ children }: { children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>
}
