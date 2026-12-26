import { AirportPage, airportMetadata } from '@/components/AirportPage'

export const metadata = airportMetadata({ locale: 'no', airportId: 'podgorica' })

export default function Page() {
  return <AirportPage locale="no" airportId="podgorica" />
}
