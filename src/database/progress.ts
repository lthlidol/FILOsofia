import { withDB, type LessonProgress } from './db'
import { pruneHistory } from './history'

export function getLessonProgress(lessonId: string): Promise<LessonProgress | undefined> {
  return withDB((db) => db.get('lessonProgress', lessonId))
}

export function listLessonProgress(): Promise<LessonProgress[]> {
  return withDB((db) => db.getAll('lessonProgress'))
}

/** Registra que a aula foi aberta. Na primeira vez, registra "aula iniciada" no histórico. */
export async function recordLessonOpened(lessonId: string, now = new Date()): Promise<LessonProgress> {
  const result = await withDB(async (db) => {
    const tx = db.transaction(['lessonProgress', 'history'], 'readwrite')
    const store = tx.objectStore('lessonProgress')
    const iso = now.toISOString()
    const current = await store.get(lessonId)
    const next: LessonProgress = current
      ? { ...current, lastOpenedAt: iso, openCount: current.openCount + 1 }
      : { lessonId, firstOpenedAt: iso, lastOpenedAt: iso, openCount: 1 }
    await store.put(next)
    if (!current) await tx.objectStore('history').add({ type: 'aula-iniciada', refId: lessonId, at: iso })
    await tx.done
    return next
  })
  await pruneHistory()
  return result
}

/** Marca ou desmarca a aula como concluída. */
export async function setLessonCompleted(lessonId: string, completed: boolean, now = new Date()): Promise<LessonProgress> {
  const result = await withDB(async (db) => {
    const tx = db.transaction(['lessonProgress', 'history'], 'readwrite')
    const store = tx.objectStore('lessonProgress')
    const iso = now.toISOString()
    const current = (await store.get(lessonId)) ?? { lessonId, firstOpenedAt: iso, lastOpenedAt: iso, openCount: 1 }
    const next: LessonProgress = { ...current }
    if (completed) {
      next.completedAt = iso
      await tx.objectStore('history').add({ type: 'aula-concluida', refId: lessonId, at: iso })
    } else {
      delete next.completedAt
    }
    await store.put(next)
    await tx.done
    return next
  })
  await pruneHistory()
  return result
}
