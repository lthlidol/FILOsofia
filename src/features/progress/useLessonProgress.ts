import { useEffect, useState } from 'react'
import type { LessonProgress } from '../../database/db'
import { recordLessonOpened, setLessonCompleted } from '../../database/progress'

/**
 * Registra a abertura da aula e permite marcá-la como concluída.
 * Se o armazenamento falhar, a aula continua funcionando; só o progresso não é salvo.
 */
export function useLessonProgress(lessonId: string, enabled: boolean) {
  const [progress, setProgress] = useState<LessonProgress | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!enabled) return
    let active = true
    recordLessonOpened(lessonId)
      .then((p) => active && setProgress(p))
      .catch((e: Error) => active && setError(e.message))
    return () => {
      active = false
    }
  }, [lessonId, enabled])

  const toggleCompleted = async () => {
    setBusy(true)
    setError(null)
    try {
      setProgress(await setLessonCompleted(lessonId, !progress?.completedAt))
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return { progress, error, busy, toggleCompleted }
}
