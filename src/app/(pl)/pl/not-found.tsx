import { NotFoundContent } from '@/components/NotFoundContent'

// Shown when a page in this language calls notFound(), for example an unknown car id.
export default function NotFound() {
  return <NotFoundContent locale="pl" />
}
