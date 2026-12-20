import { getMode } from './prompts'
import type { TutorMessage } from './useTutorChat'

/** Texto da anotação criada a partir de uma resposta do professor de IA. */
export function noteFromAnswer(question: TutorMessage | undefined, answer: TutorMessage): { title: string; body: string } {
  const q = question?.content ?? ''
  const short = q.length > 60 ? `${q.slice(0, 57)}…` : q
  const when = new Date(answer.at).toLocaleString('pt-BR')
  return {
    title: `Professor de IA: ${short || 'resposta'}`,
    body: [
      q ? `Pergunta:\n${q}` : '',
      `Resposta (GERADA POR IA — modelo ${answer.model}, modo ${getMode(answer.mode).label}, ${when}). Pode conter erros; confira em fontes confiáveis antes de usar:\n${answer.content}`,
    ].filter(Boolean).join('\n\n'),
  }
}
