import { HomePage, homeMetadata } from '@/components/home/HomePage'

export const metadata = homeMetadata('no')

export default function Page() {
  return <HomePage locale="no" />
}
