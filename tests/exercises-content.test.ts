import { describe, expect, it } from 'vitest'
import { DICTIONARY } from '../src/data/dictionary'
import { EXERCISES } from '../src/data/exercises/catalog'
import { KIND_LABEL } from '../src/data/exercises/criteria'
import { LESSONS } from '../src/data/library/catalog'

describe('exercícios', () => {
  it('ids únicos e todos os focos da especificação cobertos', () => {
    expect(new Set(EXERCISES.map((e) => e.id)).size).toBe(EXERCISES.length)
    expect(new Set(EXERCISES.map((e) => e.kind))).toEqual(new Set(Object.keys(KIND_LABEL)))
  })

  it.each(EXERCISES.map((e) => [e.id, e]))('%s: exige reflexão e tem ligações válidas', (_id, e) => {
    for (const l of e.lessons) expect(LESSONS.map((x) => x.id)).toContain(l)
    for (const c of e.concepts) expect(DICTIONARY.map((x) => x.id)).toContain(c)
    const ids = e.prompts.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    // Pede posição, objeção e resposta à objeção — não só definição.
    expect(ids).toEqual(expect.arrayContaining(['tese', 'objecao', 'resposta']))
    expect(e.perspectives.length).toBeGreaterThanOrEqual(2)
    expect(e.pitfalls.length).toBeGreaterThanOrEqual(1)
    expect(e.review.status).toBe('rascunho-ia')
    // Nenhuma pergunta pede apenas para "definir" algo.
    for (const p of e.prompts) expect(p.label).not.toMatch(/^defina\b/i)
  })

  it('o exercício de hedonismo segue os cuidados conceituais da especificação', () => {
    const e = EXERCISES.find((x) => x.id === 'prazer-e-responsabilidade')!
    const text = JSON.stringify(e)
    expect(text).toMatch(/ausência de sentido universal de ausência de valores/)
    expect(e.pitfalls.join(' ')).toMatch(/hedonismo conduz ao niilismo/)
    expect(e.pitfalls.join(' ')).toMatch(/toda pessoa niilista age de maneira irresponsável/)
  })
})
