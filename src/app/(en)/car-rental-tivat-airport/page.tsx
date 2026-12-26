import { AirportPage, airportMetadata } from '@/components/AirportPage'

export const metadata = airportMetadata({ locale: 'en', airportId: 'tivat' })

export default function Page() {
  return <AirportPage locale="en" airportId="tivat" />
}
