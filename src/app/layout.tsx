import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import '@/styles/tokens.css'
import '@/styles/global.css'
import { caveat, dmSans, manrope } from './fonts'

// Temporary single root layout. Step 1.4 replaces it with one root layout per language.
export const metadata: Metadata = {
  title: 'NORBIL · Car rental in Montenegro',
  description: 'Family-run car rental in Montenegro with pick-up at Podgorica and Tivat airports.',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSans.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  )
}
