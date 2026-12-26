import { AirportPage, airportMetadata } from '@/components/AirportPage'

export const metadata = airportMetadata({ locale: 'pl', airportId: 'podgorica' })

export default function Page() {
  return <AirportPage locale="pl" airportId="podgorica" />
}
