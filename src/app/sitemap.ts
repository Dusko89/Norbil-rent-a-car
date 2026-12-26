import type { MetadataRoute } from 'next'

import { LOCALES } from '@/i18n/locales'
import { absoluteUrl, englishOnlyPaths, pageAlternates, translatedPaths } from '@/lib/seo'

// /sitemap.xml, made at build time from the data. No lastmod: the site does not know when a
// page really changed, and a date that is wrong makes Google ignore them all.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...translatedPaths.flatMap((path) =>
      LOCALES.map((locale) => {
        const { canonical, languages } = pageAlternates(locale, path)
        return { url: canonical, alternates: { languages } }
      }),
    ),
    ...englishOnlyPaths.map((path) => ({ url: absoluteUrl(path) })),
  ]
}
