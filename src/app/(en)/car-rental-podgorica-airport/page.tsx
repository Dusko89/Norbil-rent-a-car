import { AirportPage, airportMetadata } from '@/components/AirportPage'

export const metadata = airportMetadata({ locale: 'en', airportId: 'podgorica' })

export default function Page() {
  return <AirportPage locale="en" airportId="podgorica" />
}
