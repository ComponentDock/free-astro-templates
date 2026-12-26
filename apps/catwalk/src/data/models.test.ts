import { describe, expect, it } from 'vitest'
import { EMPTY_FILTERS, MODELS, SEARCH_EVENT, matchesFilters } from './models'

describe('models data', () => {
  it('ships the six-model roster with search attributes', () => {
    expect(MODELS).toHaveLength(6)
    expect(MODELS.map((model) => model.name)).toEqual([
      'Patricia Becket',
      'Emily Stewart',
      'Sofia Scott',
      'Chloe Johnson',
      'Victoria Henderson',
      'Ella Turner',
    ])
    expect(MODELS[0]!.search).toEqual({
      height: '5.9',
      bust: '90cm',
      waist: '65',
      hips: '90',
      eyes: 'Blue',
    })
    expect(MODELS[1]!.image).toBe('https://picsum.photos/seed/catwalk-model-2/600/800')
    expect(MODELS[5]!.search.eyes).toBe('Black')
  })

  it('starts from an empty filter set and names the cross-island event', () => {
    expect(EMPTY_FILTERS).toEqual({ height: '', bust: '', waist: '', hips: '', eyes: '' })
    expect(SEARCH_EVENT).toBe('catwalk:search')
  })
})

describe('matchesFilters', () => {
  const [patricia, emily] = MODELS

  it('matches everything when every filter is empty', () => {
    expect(matchesFilters(patricia!, EMPTY_FILTERS)).toBe(true)
    expect(matchesFilters(emily!, EMPTY_FILTERS)).toBe(true)
  })

  it('matches a single attribute', () => {
    expect(matchesFilters(emily!, { ...EMPTY_FILTERS, height: '5.8' })).toBe(true)
    expect(matchesFilters(patricia!, { ...EMPTY_FILTERS, height: '5.8' })).toBe(false)
    expect(matchesFilters(patricia!, { ...EMPTY_FILTERS, eyes: 'Blue' })).toBe(true)
    expect(matchesFilters(emily!, { ...EMPTY_FILTERS, eyes: 'Blue' })).toBe(false)
  })

  it('combines filters with AND semantics', () => {
    expect(matchesFilters(patricia!, { ...EMPTY_FILTERS, height: '5.9', eyes: 'Blue' })).toBe(true)
    expect(matchesFilters(patricia!, { ...EMPTY_FILTERS, height: '5.9', eyes: 'Gray' })).toBe(false)
    expect(
      matchesFilters(emily!, {
        height: '5.8',
        bust: '85cm',
        waist: '70',
        hips: '95',
        eyes: 'Green',
      }),
    ).toBe(true)
    expect(
      matchesFilters(emily!, {
        height: '5.8',
        bust: '90cm',
        waist: '70',
        hips: '95',
        eyes: 'Green',
      }),
    ).toBe(false)
  })
})
