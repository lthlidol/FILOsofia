import { LESSONS } from './library/catalog'
import { loadLesson } from './library/loadLesson'

export interface DailyQuestion {
  lessonId: string
  lessonTitle: string
  question: string
}

/** Número do dia (horário local), usado para trocar a questão uma vez por dia. */
export function dayNumber(date: Date): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)
}

/**
 * Escolhe uma questão reflexiva das aulas locais, alternando entre aulas
 * a cada dia. Não usa internet nem IA.
 */
export async function getDailyQuestion(date = new Date()): Promise<DailyQuestion> {
  const n = dayNumber(date)
  const lesson = LESSONS[n % LESSONS.length]
  const body = await loadLesson(lesson.id)
  const question = body.questions[Math.floor(n / LESSONS.length) % body.questions.length]
  return { lessonId: lesson.id, lessonTitle: lesson.title, question }
}
