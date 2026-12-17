import { getEntry } from '../data/dictionary'
import type { Exercise } from '../types/content'
import { normalize } from './search'

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length
}

export interface PromptFeedback {
  promptId: string
  label: string
  words: number
  minWords: number
  state: 'vazio' | 'curto' | 'desenvolvido'
}

export interface StructuralFeedback {
  prompts: PromptFeedback[]
  conceptsUsed: string[]
  conceptsNotUsed: string[]
}

/** Termos que contam como "usou o conceito" (termo do dicionário e variações simples). */
function conceptTerms(id: string): string[] {
  const entry = getEntry(id)
  const base = entry ? entry.term.replace(/\s*\(.*\)\s*/, '') : id
  return [base, id.replace(/-/g, ' ')].map(normalize)
}

/**
 * Retorno automático e local. Verifica apenas a ESTRUTURA da resposta
 * (partes preenchidas, desenvolvimento mínimo, menção aos conceitos).
 * Não avalia a qualidade das ideias nem a posição defendida.
 */
export function structuralFeedback(exercise: Exercise, fields: Record<string, string>): StructuralFeedback {
  const prompts = exercise.prompts.map((p): PromptFeedback => {
    const words = countWords(fields[p.id] ?? '')
    const state = words === 0 ? 'vazio' : words < p.minWords ? 'curto' : 'desenvolvido'
    return { promptId: p.id, label: p.label, words, minWords: p.minWords, state }
  })
  const allText = normalize(Object.values(fields).join(' '))
  const conceptsUsed = exercise.concepts.filter((c) => conceptTerms(c).some((t) => allText.includes(t)))
  return {
    prompts,
    conceptsUsed,
    conceptsNotUsed: exercise.concepts.filter((c) => !conceptsUsed.includes(c)),
  }
}

/** Partes deixadas em branco (impedem concluir). */
export function emptyPrompts(exercise: Exercise, fields: Record<string, string>): string[] {
  return exercise.prompts.filter((p) => countWords(fields[p.id] ?? '') === 0).map((p) => p.id)
}
