import { HomePage, homeMetadata } from '@/components/home/HomePage'

export const metadata = homeMetadata('pl')

export default function Page() {
  return <HomePage locale="pl" />
}
