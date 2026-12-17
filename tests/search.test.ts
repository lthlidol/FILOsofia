import { describe, expect, it } from 'vitest'
import { matches, normalize } from '../src/utils/search'

describe('busca', () => {
  it('ignora acentos e maiúsculas', () => {
    expect(normalize('  Ética Política ')).toBe('etica politica')
    expect(matches('etica', ['Ética'])).toBe(true)
    expect(matches('ÉTICA', ['etica'])).toBe(true)
  })

  it('exige todas as palavras, em qualquer campo', () => {
    expect(matches('prazer epicuro', ['Epicuro', 'o prazer como tranquilidade'])).toBe(true)
    expect(matches('prazer kant', ['Epicuro', 'prazer'])).toBe(false)
  })

  it('busca vazia encontra tudo', () => {
    expect(matches('   ', ['qualquer coisa'])).toBe(true)
  })
})
