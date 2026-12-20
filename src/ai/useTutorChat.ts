import { useCallback, useEffect, useRef, useState } from 'react'
import { diagnose, type Diagnosis } from './diagnose'
import { AiError, streamChat, type ChatMessage } from './ollama'
import { systemPrompt, type Depth, type TutorMode } from './prompts'

export interface TutorMessage {
  id: number
  role: 'user' | 'assistant'
  content: string
  mode: TutorMode
  depth: Depth
  model: string
  at: string
  status: 'streaming' | 'done' | 'stopped' | 'error'
  error?: Diagnosis
}

/** Quantas mensagens anteriores vão junto, para o modelo lembrar a conversa sem ficar lento. */
export const HISTORY_LIMIT = 10

let nextId = 1

/** Monta a lista enviada ao modelo: instrução de sistema + conversa recente + nova pergunta. */
export function buildRequest(history: TutorMessage[], question: string, mode: TutorMode, depth: Depth): ChatMessage[] {
  const recent = history
    .filter((m) => m.content.trim() && (m.role === 'user' || m.status === 'done' || m.status === 'stopped'))
    .slice(-HISTORY_LIMIT)
    .map((m): ChatMessage => ({ role: m.role, content: m.content }))
  return [{ role: 'system', content: systemPrompt(mode, depth) }, ...recent, { role: 'user', content: question }]
}

/**
 * Conversa com o professor de IA. A conversa fica só na memória enquanto a
 * tela está aberta; para guardar uma resposta, use "Salvar no caderno".
 */
export function useTutorChat(baseUrl: string, model: string) {
  const [messages, setMessages] = useState<TutorMessage[]>([])
  const [busy, setBusy] = useState(false)
  const ctrlRef = useRef<AbortController | null>(null)

  useEffect(() => () => ctrlRef.current?.abort(), [])

  const update = (id: number, change: (m: TutorMessage) => TutorMessage) =>
    setMessages((list) => list.map((m) => (m.id === id ? change(m) : m)))

  const send = useCallback(
    async (question: string, mode: TutorMode, depth: Depth) => {
      const text = question.trim()
      if (!text || busy) return
      const at = new Date().toISOString()
      const userMsg: TutorMessage = { id: nextId++, role: 'user', content: text, mode, depth, model, at, status: 'done' }
      const answer: TutorMessage = { id: nextId++, role: 'assistant', content: '', mode, depth, model, at, status: 'streaming' }
      const request = buildRequest(messages, text, mode, depth)
      setMessages((list) => [...list, userMsg, answer])
      setBusy(true)
      const ctrl = new AbortController()
      ctrlRef.current = ctrl
      try {
        await streamChat({
          baseUrl,
          model,
          messages: request,
          signal: ctrl.signal,
          onToken: (piece) => update(answer.id, (m) => ({ ...m, content: m.content + piece })),
        })
        update(answer.id, (m) => ({ ...m, status: 'done', at: new Date().toISOString() }))
      } catch (e) {
        if (e instanceof AiError && e.kind === 'aborted') {
          update(answer.id, (m) => ({ ...m, status: 'stopped' }))
        } else {
          update(answer.id, (m) => ({ ...m, status: 'error', error: diagnose(e, baseUrl, model) }))
        }
      } finally {
        ctrlRef.current = null
        setBusy(false)
      }
    },
    [baseUrl, model, busy, messages],
  )

  const stop = useCallback(() => ctrlRef.current?.abort(), [])
  const clear = useCallback(() => {
    ctrlRef.current?.abort()
    setMessages([])
  }, [])

  return { messages, busy, send, stop, clear }
}
