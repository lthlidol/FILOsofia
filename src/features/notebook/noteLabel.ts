import type { Note } from '../../database/db'

/** Título exibido: o título, ou o começo do texto, ou "Sem título". */
export function noteLabel(note: Pick<Note, 'title' | 'body'>): string {
  const title = note.title.trim()
  if (title) return title
  const first = note.body.trim().split('\n')[0] ?? ''
  if (!first) return 'Sem título'
  return first.length > 60 ? `${first.slice(0, 57)}…` : first
}
