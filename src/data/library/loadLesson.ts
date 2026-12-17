import type { LessonBody } from '../../types/content'

/**
 * Carrega o texto de uma aula sob demanda: cada aula vira um arquivo
 * separado no build e só é baixada/lida quando aberta.
 */
const modules = import.meta.glob<{ default: LessonBody }>('./lessons/*.ts')

export async function loadLesson(id: string): Promise<LessonBody> {
  const loader = modules[`./lessons/${id}.ts`]
  if (!loader) throw new Error(`Aula "${id}" não encontrada.`)
  return (await loader()).default
}

export function hasLessonBody(id: string): boolean {
  return `./lessons/${id}.ts` in modules
}
