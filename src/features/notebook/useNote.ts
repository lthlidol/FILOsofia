import { useCallback, useEffect, useRef, useState } from 'react'
import type { SaveState } from '../../components/SaveIndicator'
import type { Note } from '../../database/db'
import { deleteNote, getNote, updateNote } from '../../database/notes'

type Editable = Pick<Note, 'title' | 'body' | 'lessonId' | 'conceptId'>

const AUTOSAVE_MS = 800

/** Carrega uma anotação e salva automaticamente as alterações. */
export function useNote(id: string) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing' | 'error'>('loading')
  const [loadError, setLoadError] = useState('')
  const [note, setNote] = useState<Note | null>(null)
  const [draft, setDraft] = useState<Editable>({ title: '', body: '' })
  const [saveState, setSaveState] = useState<SaveState>({ kind: 'idle' })

  const dirty = useRef(false)
  const latest = useRef(draft)
  useEffect(() => {
    latest.current = draft
  }, [draft])

  useEffect(() => {
    let active = true
    getNote(id)
      .then((n) => {
        if (!active) return
        if (!n) return setStatus('missing')
        setNote(n)
        setDraft({ title: n.title, body: n.body, lessonId: n.lessonId, conceptId: n.conceptId })
        setSaveState({ kind: 'saved', at: n.updatedAt })
        setStatus('ready')
      })
      .catch((e: Error) => {
        if (!active) return
        setLoadError(e.message)
        setStatus('error')
      })
    return () => {
      active = false
    }
  }, [id])

  const flush = useCallback(async () => {
    if (!dirty.current) return
    dirty.current = false
    setSaveState({ kind: 'saving' })
    try {
      const saved = await updateNote(id, latest.current)
      setNote(saved)
      setSaveState({ kind: 'saved', at: saved.updatedAt })
    } catch (e) {
      dirty.current = true
      setSaveState({ kind: 'error', message: (e as Error).message })
    }
  }, [id])

  useEffect(() => {
    if (!dirty.current) return
    const t = setTimeout(() => void flush(), AUTOSAVE_MS)
    return () => clearTimeout(t)
  }, [draft, flush])

  useEffect(() => () => void flush(), [flush])

  const change = (changes: Partial<Editable>) => {
    dirty.current = true
    setSaveState({ kind: 'pending' })
    setDraft((d) => ({ ...d, ...changes }))
  }

  const remove = async (): Promise<boolean> => {
    try {
      dirty.current = false
      await deleteNote(id)
      return true
    } catch (e) {
      setSaveState({ kind: 'error', message: (e as Error).message })
      return false
    }
  }

  return { status, loadError, note, draft, saveState, change, remove, retrySave: flush }
}
