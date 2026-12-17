import { useCallback, useEffect, useRef, useState } from 'react'
import { deleteAnswer, getAnswer, saveDraft, submitAnswer } from '../../database/answers'
import type { ExerciseAnswer } from '../../database/db'

export type SaveState =
  | { kind: 'idle' }
  | { kind: 'pending' }
  | { kind: 'saving' }
  | { kind: 'saved'; at: string }
  | { kind: 'error'; message: string }

const AUTOSAVE_MS = 800

/**
 * Carrega e salva a resposta de um exercício.
 * O texto é salvo automaticamente pouco depois que o estudante para de digitar
 * e também ao sair da página.
 */
export function useExerciseAnswer(exerciseId: string) {
  const [loaded, setLoaded] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [answer, setAnswer] = useState<ExerciseAnswer | null>(null)
  const [fields, setFields] = useState<Record<string, string>>({})
  const [selfCheck, setSelfCheck] = useState<string[]>([])
  const [saveState, setSaveState] = useState<SaveState>({ kind: 'idle' })

  const dirty = useRef(false)
  const latest = useRef({ fields, selfCheck })
  useEffect(() => {
    latest.current = { fields, selfCheck }
  }, [fields, selfCheck])

  useEffect(() => {
    let active = true
    getAnswer(exerciseId)
      .then((a) => {
        if (!active) return
        setAnswer(a ?? null)
        setFields(a?.fields ?? {})
        setSelfCheck(a?.selfCheck ?? [])
        if (a?.updatedAt) setSaveState({ kind: 'saved', at: a.updatedAt })
        setLoaded(true)
      })
      .catch((e: Error) => {
        if (!active) return
        setLoadError(e.message)
        setLoaded(true)
      })
    return () => {
      active = false
    }
  }, [exerciseId])

  const flush = useCallback(async () => {
    if (!dirty.current) return
    dirty.current = false
    setSaveState({ kind: 'saving' })
    try {
      const saved = await saveDraft(exerciseId, latest.current.fields, latest.current.selfCheck)
      setAnswer(saved)
      setSaveState({ kind: 'saved', at: saved.updatedAt })
    } catch (e) {
      dirty.current = true
      setSaveState({ kind: 'error', message: (e as Error).message })
    }
  }, [exerciseId])

  // Salvamento automático com pequeno atraso.
  useEffect(() => {
    if (!dirty.current) return
    const t = setTimeout(() => void flush(), AUTOSAVE_MS)
    return () => clearTimeout(t)
  }, [fields, selfCheck, flush])

  // Ao sair da página, salva o que estiver pendente.
  useEffect(() => () => void flush(), [flush])

  const markDirty = () => {
    dirty.current = true
    setSaveState({ kind: 'pending' })
  }

  const setField = (id: string, value: string) => {
    markDirty()
    setFields((f) => ({ ...f, [id]: value }))
  }

  const toggleCheck = (id: string) => {
    markDirty()
    setSelfCheck((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  }

  const submit = async (): Promise<boolean> => {
    dirty.current = false
    setSaveState({ kind: 'saving' })
    try {
      const saved = await submitAnswer(exerciseId, fields, selfCheck)
      setAnswer(saved)
      setSaveState({ kind: 'saved', at: saved.updatedAt })
      return true
    } catch (e) {
      dirty.current = true
      setSaveState({ kind: 'error', message: (e as Error).message })
      return false
    }
  }

  const remove = async () => {
    try {
      dirty.current = false
      await deleteAnswer(exerciseId)
      setAnswer(null)
      setFields({})
      setSelfCheck([])
      setSaveState({ kind: 'idle' })
    } catch (e) {
      setSaveState({ kind: 'error', message: (e as Error).message })
    }
  }

  return { loaded, loadError, answer, fields, selfCheck, saveState, setField, toggleCheck, submit, remove, retrySave: flush }
}
