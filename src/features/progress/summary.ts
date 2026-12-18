import { listAnswers } from '../../database/answers'
import type { ExerciseAnswer, HistoryEntry, LessonProgress } from '../../database/db'
import { listHistory } from '../../database/history'
import { listNotes } from '../../database/notes'
import { listLessonProgress } from '../../database/progress'
import { getExercise } from '../../data/exercises/catalog'
import { getLessonMeta } from '../../data/library/catalog'

export interface StudySummary {
  lessons: LessonProgress[]
  answers: ExerciseAnswer[]
  notesCount: number
  history: HistoryEntry[]
  /** Aula aberta mais recentemente (que ainda existe no catálogo). */
  lastLesson?: LessonProgress
  /** Rascunho de exercício editado mais recentemente. */
  lastDraft?: ExerciseAnswer
}

const byDesc = <T,>(key: (t: T) => string) => (a: T, b: T) => key(b).localeCompare(key(a))

export async function loadStudySummary(historyLimit = 30): Promise<StudySummary> {
  const [lessons, answers, notes, history] = await Promise.all([
    listLessonProgress(),
    listAnswers(),
    listNotes(),
    listHistory(historyLimit),
  ])
  const known = lessons.filter((l) => getLessonMeta(l.lessonId))
  const lastLesson = [...known].sort(byDesc((l) => l.lastOpenedAt))[0]
  const lastDraft = answers
    .filter((a) => a.status === 'rascunho' && getExercise(a.exerciseId) && Object.values(a.fields).some((v) => v.trim()))
    .sort(byDesc((a) => a.updatedAt))[0]
  return { lessons: known, answers, notesCount: notes.length, history, lastLesson, lastDraft }
}

/** Frase legível para um registro do histórico. */
export function describeHistory(h: HistoryEntry): { text: string; to?: string } {
  switch (h.type) {
    case 'aula-iniciada': {
      const t = getLessonMeta(h.refId)?.title
      return { text: `Começou a aula "${t ?? h.refId}"`, to: t ? `/biblioteca/${h.refId}` : undefined }
    }
    case 'aula-concluida': {
      const t = getLessonMeta(h.refId)?.title
      return { text: `Concluiu a aula "${t ?? h.refId}"`, to: t ? `/biblioteca/${h.refId}` : undefined }
    }
    case 'exercicio-concluido': {
      const t = getExercise(h.refId)?.title
      return { text: `Concluiu o exercício "${t ?? h.refId}"`, to: t ? `/exercicios/${h.refId}` : undefined }
    }
    case 'anotacao-criada':
      return { text: 'Criou uma anotação', to: `/caderno/${h.refId}` }
  }
}
