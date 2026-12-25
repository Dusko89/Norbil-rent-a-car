import type { Metadata } from 'next'

import { NotFoundContent } from '@/components/NotFoundContent'
import { RootShell } from '@/components/RootShell'

// The 404 page for URLs that match no route at all. The site has three root layouts
// (EN, NO, PL), so there is no single layout to build a 404 from; this file brings its own.
// It returns a real 404 status, and Next.js adds noindex.
export const metadata: Metadata = {
  title: 'Page not found | NORBIL',
}

export default function GlobalNotFound() {
  return (
    <RootShell locale="en">
      <NotFoundContent locale="en" />
    </RootShell>
  )
}
