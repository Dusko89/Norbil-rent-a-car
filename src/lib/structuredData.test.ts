import { describe, expect, it } from 'vitest'

import { breadcrumbData, companyData, faqData, toJsonLd } from './structuredData'

describe('companyData', () => {
  it('describes the same company in every language', () => {
    const en = companyData('en')
    const no = companyData('no')
    expect(en['@id']).toBe('https://norbil.me/#organization')
    expect(no['@id']).toBe(en['@id'])
    expect(no.description).not.toBe(en.description)
  })

  it('claims no rating: Google ignores ratings a company gives itself', () => {
    expect(companyData('en')).not.toHaveProperty('aggregateRating')
    expect(companyData('en')).not.toHaveProperty('review')
  })
})

describe('breadcrumbData', () => {
  it('goes from the home page of the language to the page, with full addresses', () => {
    const items = breadcrumbData('no', '/car-rental-tivat-airport', 'Leiebil Tivat flyplass').itemListElement
    expect(items.map((item) => [item.position, item.name, item.item])).toEqual([
      [1, 'NORBIL', 'https://norbil.me/no'],
      [2, 'Leiebil Tivat flyplass', 'https://norbil.me/no/leiebil-tivat-flyplass'],
    ])
  })
})

describe('faqData', () => {
  it('keeps the questions and answers as they are on the page', () => {
    const data = faqData([{ q: 'Is there a deposit?', a: 'No.' }])
    expect(data.mainEntity).toEqual([
      { '@type': 'Question', name: 'Is there a deposit?', acceptedAnswer: { '@type': 'Answer', text: 'No.' } },
    ])
  })
})

describe('toJsonLd', () => {
  it('cannot close the script tag it is written in', () => {
    const json = toJsonLd({ name: '</script><b>' })
    expect(json).not.toContain('<')
    expect(JSON.parse(json)).toEqual({ name: '</script><b>' })
  })
})
