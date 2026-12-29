import { Caveat, DM_Sans, Manrope } from 'next/font/google'

/*
  next/font downloads these fonts at build time and serves them from our own domain,
  so the visitor's browser never contacts Google. All three are licensed under the
  SIL Open Font License 1.1 (see src/styles/fonts/LICENSES.md).

  Subsets: latin covers English and Norwegian (æ ø å); latin-ext adds Polish and
  Montenegrin Latin (ą ę ł ś ź ż č ć š ž đ). Add cyrillic when the Russian version starts.
  `subsets` lists what is preloaded. The other alphabets are still in the CSS, and the browser
  fetches one only when a page has such a letter (Š in Škoda, ł in Polish).
*/

export const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

// Caveat is only for signatures and postcards, never in the first paint, so it is not preloaded.
export const caveat = Caveat({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-caveat',
  display: 'swap',
  preload: false,
})
