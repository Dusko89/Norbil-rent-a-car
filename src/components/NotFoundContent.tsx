import Link from 'next/link'

import { localizedPath, type Locale } from '@/i18n/locales'
import { ui } from '@/i18n/ui'

// The body of a 404 page, in the language of the section the visitor was in.
export function NotFoundContent({ locale }: { locale: Locale }) {
  const t = ui[locale]
  return (
    <div className="wrap" style={{ paddingTop: 'var(--sp-8)', display: 'grid', gap: 'var(--sp-4)' }}>
      <h1>{t.notFoundTitle}</h1>
      <p>{t.notFoundText}</p>
      <p>
        <Link href={localizedPath(locale, '/')}>{t.backHome}</Link>
      </p>
    </div>
  )
}
