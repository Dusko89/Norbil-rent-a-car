import Link from 'next/link'

import { localizedPath, type Locale } from '@/i18n/locales'
import { getDictionary } from '@/i18n'

// The body of a 404 page, in the language of the section the visitor was in.
export function NotFoundContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  return (
    <div className="wrap" style={{ paddingTop: 'var(--sp-8)', display: 'grid', gap: 'var(--sp-4)' }}>
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <p>
        <Link href={localizedPath(locale, '/')}>{t.notFound.backHome}</Link>
      </p>
    </div>
  )
}
