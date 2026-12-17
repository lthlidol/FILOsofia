import { getDB, toStorageError, type ExerciseAnswer } from './db'

const MAX_REVISIONS = 10

export async function getAnswer(exerciseId: string): Promise<ExerciseAnswer | undefined> {
  try {
    return await (await getDB()).get('answers', exerciseId)
  } catch (e) {
    throw toStorageError(e)
  }
}

export async function listAnswers(): Promise<ExerciseAnswer[]> {
  try {
    return await (await getDB()).getAll('answers')
  } catch (e) {
    throw toStorageError(e)
  }
}

function emptyAnswer(exerciseId: string): ExerciseAnswer {
  return { exerciseId, fields: {}, selfCheck: [], status: 'rascunho', updatedAt: '', revisions: [] }
}

/** Salva o texto em andamento. Não altera o status de uma resposta já concluída. */
export async function saveDraft(
  exerciseId: string,
  fields: Record<string, string>,
  selfCheck: string[],
  now = new Date(),
): Promise<ExerciseAnswer> {
  try {
    const db = await getDB()
    const tx = db.transaction('answers', 'readwrite')
    const current = (await tx.store.get(exerciseId)) ?? emptyAnswer(exerciseId)
    const next: ExerciseAnswer = { ...current, fields, selfCheck, updatedAt: now.toISOString() }
    await tx.store.put(next)
    await tx.done
    return next
  } catch (e) {
    throw toStorageError(e)
  }
}

/** Marca a resposta como concluída e guarda esta versão no histórico. */
export async function submitAnswer(
  exerciseId: string,
  fields: Record<string, string>,
  selfCheck: string[],
  now = new Date(),
): Promise<ExerciseAnswer> {
  try {
    const db = await getDB()
    const tx = db.transaction('answers', 'readwrite')
    const current = (await tx.store.get(exerciseId)) ?? emptyAnswer(exerciseId)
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
    await tx.store.put(next)
    await tx.done
    return next
  } catch (e) {
    throw toStorageError(e)
  }
}

export async function deleteAnswer(exerciseId: string): Promise<void> {
  try {
    await (await getDB()).delete('answers', exerciseId)
  } catch (e) {
    throw toStorageError(e)
  }
}
