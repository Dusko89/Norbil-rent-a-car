// Optional extras a guest can add to a request. Names are in the dictionaries (src/i18n/dictionaries), keyed by id.
// Later: a D1 table `extras` with the id as primary key.
//
// Full coverage is not an extra: its price depends on the car (see cars.ts).

type ExtraFields = {
  // Price in EUR. An estimate, recalculated on the server.
  readonly price: number
  // true: price per rental day. false: one price for the whole rental.
  readonly perDay: boolean
}

const extraRecords = {
  'additional-driver': { price: 5, perDay: true },
  'child-seat': { price: 5, perDay: true },
  'border-crossing': { price: 50, perDay: false },
} satisfies Record<string, ExtraFields>

export type ExtraId = keyof typeof extraRecords

export type Extra = ExtraFields & { readonly id: ExtraId }

const extraIds = Object.keys(extraRecords) as ExtraId[]

export const extras: readonly Extra[] = extraIds.map((id) => ({ id, ...extraRecords[id] }))

export function isExtraId(id: string): id is ExtraId {
  return Object.hasOwn(extraRecords, id)
}

export function getExtraById(id: string): Extra | undefined {
  return extras.find((extra) => extra.id === id)
}
