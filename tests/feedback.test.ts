import { describe, expect, it } from 'vitest'
import { getExercise } from '../src/data/exercises/catalog'
import { countWords, emptyPrompts, structuralFeedback } from '../src/utils/feedback'

const ex = getExercise('sou-assim-mesmo')!

describe('retorno estrutural', () => {
  it('conta palavras', () => {
    expect(countWords('')).toBe(0)
    expect(countWords('  uma  duas\ntrês ')).toBe(3)
  })

  it('classifica partes vazias, curtas e desenvolvidas', () => {
    const fb = structuralFeedback(ex, { interpretacao: 'Sim.', tese: Array(10).fill('palavra').join(' ') })
    const byId = Object.fromEntries(fb.prompts.map((p) => [p.promptId, p.state]))
    expect(byId.interpretacao).toBe('curto')
    expect(byId.tese).toBe('desenvolvido')
    expect(byId.objecao).toBe('vazio')
  })

  it('reconhece conceitos usados, com ou sem acento', () => {
    const fb = structuralFeedback(ex, { interpretacao: 'Acho que é ma fe, no sentido de Sartre.' })
    expect(fb.conceptsUsed).toEqual(['ma-fe'])
    expect(fb.conceptsNotUsed).toEqual(['existencialismo'])
    expect(structuralFeedback(ex, { x: 'Isso é MÁ-FÉ.' }).conceptsUsed).toContain('ma-fe')
  })

  it('aponta partes em branco', () => {
    expect(emptyPrompts(ex, { tese: 'x' })).toEqual(ex.prompts.map((p) => p.id).filter((id) => id !== 'tese'))
  })
})
