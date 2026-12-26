import { AirportPage, airportMetadata } from '@/components/AirportPage'

export const metadata = airportMetadata({ locale: 'no', airportId: 'tivat' })

export default function Page() {
  return <AirportPage locale="no" airportId="tivat" />
}
