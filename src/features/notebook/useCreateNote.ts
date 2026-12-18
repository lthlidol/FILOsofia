import { useState } from 'react'
import { createNote } from '../../database/notes'
import { navigate } from '../../router'

/** Cria uma anotação (opcionalmente ligada a uma aula ou conceito) e abre o editor. */
export function useCreateNote() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const create = async (link: { lessonId?: string; conceptId?: string } = {}) => {
    setBusy(true)
    setError(null)
    try {
      const note = await createNote(link)
      navigate(`/caderno/${note.id}`)
    } catch (e) {
      setError((e as Error).message)
      setBusy(false)
    }
  }
  return { create, busy, error }
}
