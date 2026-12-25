import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CarDetail, carMetadata, carStaticParams } from '@/components/CarDetail'
import { getCarById } from '@/data/cars'

type Props = { params: Promise<{ id: string }> }

// Only the ids in src/data/cars.ts exist. Any other id returns a real 404.
export const dynamicParams = false

export function generateStaticParams() {
  return carStaticParams()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  return carMetadata('en', id)
}

export default async function Page({ params }: Props) {
  const { id } = await params
  const car = getCarById(id)
  if (!car) notFound()
  return <CarDetail locale="en" car={car} />
}
