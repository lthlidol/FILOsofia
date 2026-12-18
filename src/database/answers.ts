import { withDB, type ExerciseAnswer } from './db'
import { pruneHistory } from './history'

const MAX_REVISIONS = 10

export function getAnswer(exerciseId: string): Promise<ExerciseAnswer | undefined> {
  return withDB((db) => db.get('answers', exerciseId))
}

export function listAnswers(): Promise<ExerciseAnswer[]> {
  return withDB((db) => db.getAll('answers'))
}

function emptyAnswer(exerciseId: string): ExerciseAnswer {
  return { exerciseId, fields: {}, selfCheck: [], status: 'rascunho', updatedAt: '', revisions: [] }
}

/** Salva o texto em andamento. Não altera o status de uma resposta já concluída. */
export function saveDraft(
  exerciseId: string,
  fields: Record<string, string>,
  selfCheck: string[],
  now = new Date(),
): Promise<ExerciseAnswer> {
  return withDB(async (db) => {
    const tx = db.transaction('answers', 'readwrite')
    const current = (await tx.store.get(exerciseId)) ?? emptyAnswer(exerciseId)
    const next: ExerciseAnswer = { ...current, fields, selfCheck, updatedAt: now.toISOString() }
    await tx.store.put(next)
    await tx.done
    return next
  })
}

/** Marca a resposta como concluída, guarda esta versão e registra no histórico. */
export async function submitAnswer(
  exerciseId: string,
  fields: Record<string, string>,
  selfCheck: string[],
  now = new Date(),
): Promise<ExerciseAnswer> {
  const result = await withDB(async (db) => {
    const tx = db.transaction(['answers', 'history'], 'readwrite')
    const answers = tx.objectStore('answers')
    const current = (await answers.get(exerciseId)) ?? emptyAnswer(exerciseId)
    const iso = now.toISOString()
    const next: ExerciseAnswer = {
      ...current,
      fields,
      selfCheck,
      status: 'concluida',
      updatedAt: iso,
      submittedAt: iso,
      revisions: [{ fields, submittedAt: iso }, ...current.revisions].slice(0, MAX_REVISIONS),
    }
    await answers.put(next)
    await tx.objectStore('history').add({ type: 'exercicio-concluido', refId: exerciseId, at: iso })
    await tx.done
    return next
  })
  await pruneHistory()
  return result
}

export function deleteAnswer(exerciseId: string): Promise<void> {
  return withDB((db) => db.delete('answers', exerciseId))
}
