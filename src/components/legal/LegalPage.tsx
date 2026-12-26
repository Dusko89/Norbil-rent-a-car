import type { Metadata } from 'next'

import { getDictionary } from '@/i18n'
import type { Locale } from '@/i18n/locales'
import { absoluteUrl, textMetadata } from '@/lib/seo'
import { PrivacyContent } from './PrivacyContent'
import { TermsContent } from './TermsContent'
import styles from './Legal.module.css'

type LegalKind = 'terms' | 'privacy'

const legalMeta: Record<LegalKind, { title: string; description: string }> = {
  terms: {
    title: 'Website & Reservation Terms',
    description:
      'Rental request and reservation terms for Norbil DOO. A request is not a confirmed booking until we confirm it in writing.',
  },
  privacy: {
    title: 'Privacy Policy',
    description: 'How Norbil DOO collects and processes personal data from rental requests.',
  },
}

// The Norwegian and Polish addresses (/no/vilkar, /pl/regulamin ...) show the same English text,
// so their canonical points to the English page and they list no language alternates: search
// engines index one copy. When a reviewed translation exists, it gets its own canonical and hreflang.
export function legalMetadata(kind: LegalKind): Metadata {
  const url = absoluteUrl(`/${kind}`)
  return { ...textMetadata({ locale: 'en', ...legalMeta[kind], url }), alternates: { canonical: url } }
}

export function LegalPage({ locale, kind }: { locale: Locale; kind: LegalKind }) {
  const note = getDictionary(locale).legal.englishOnlyNote

  return (
    <div className={`wrap ${styles.page}`}>
      {note && <p className={styles.note}>{note}</p>}
      {/* The text is English on every version, so screen readers must read it as English. */}
      <article lang="en">
        {kind === 'terms' ? <TermsContent locale={locale} /> : <PrivacyContent />}
      </article>
    </div>
  )
}
