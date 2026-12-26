import { LegalPage, legalMetadata } from '@/components/legal/LegalPage'

export const metadata = legalMetadata('terms')

export default function Page() {
  return <LegalPage locale="en" kind="terms" />
}
