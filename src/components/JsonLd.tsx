import { toJsonLd } from '@/lib/structuredData'

// Writes structured data into the page. The browser does not run it.
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />
}
