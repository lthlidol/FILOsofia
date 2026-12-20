import { vi } from 'vitest'

/**
 * Ollama falso para os testes. Responde no mesmo formato da API real
 * (https://github.com/ollama/ollama/blob/main/docs/api.md), mas é só um
 * simulador de testes: NÃO é usado pelo app.
 */
export interface FakeOptions {
  version?: string
  models?: { name: string; size?: number; details?: Record<string, string> }[]
  /** Trechos de texto da resposta do chat. */
  reply?: string[]
  /** Linhas NDJSON cruas (substitui reply). */
  rawChunks?: string[]
  chatStatus?: number
  chatError?: string
  /** Não termina a resposta (para testar "Parar"). */
  hang?: boolean
}

export function ndjson(pieces: string[]): string[] {
  return [
    ...pieces.map((p) => JSON.stringify({ model: 'm', message: { role: 'assistant', content: p }, done: false }) + '\n'),
    JSON.stringify({ model: 'm', message: { role: 'assistant', content: '' }, done: true }) + '\n',
  ]
}

function streamOf(chunks: string[], hang: boolean, signal?: AbortSignal | null): ReadableStream<Uint8Array> {
  const enc = new TextEncoder()
  return new ReadableStream({
    async start(ctrl) {
      for (const c of chunks) {
        ctrl.enqueue(enc.encode(c))
        await new Promise((r) => setTimeout(r, 5))
      }
      if (hang) {
        await new Promise<void>((_, reject) => {
          const fail = () => reject(new DOMException('aborted', 'AbortError'))
          if (signal?.aborted) fail()
          else signal?.addEventListener('abort', fail)
        })
          .catch((e) => ctrl.error(e))
        return
      }
      ctrl.close()
    },
  })
}

export function installFakeOllama(opts: FakeOptions = {}) {
  const calls: { url: string; body?: unknown }[] = []
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input)
    const body = init?.body ? JSON.parse(String(init.body)) : undefined
    calls.push({ url, body })
    if (init?.signal?.aborted) throw new DOMException('aborted', 'AbortError')
    const path = new URL(url).pathname
    if (path === '/api/version') return Response.json({ version: opts.version ?? '0.0.0-teste' })
    if (path === '/api/tags') return Response.json({ models: opts.models ?? [] })
    if (path === '/api/chat') {
      if (opts.chatStatus) return Response.json({ error: opts.chatError ?? 'erro' }, { status: opts.chatStatus })
      const chunks = opts.rawChunks ?? ndjson(opts.reply ?? ['Olá']).slice(0, opts.hang ? -1 : undefined)
      return new Response(streamOf(chunks, Boolean(opts.hang), init?.signal), { headers: { 'Content-Type': 'application/x-ndjson' } })
    }
    return new Response('not found', { status: 404 })
  })
  vi.stubGlobal('fetch', fetchMock)
  return { calls, fetchMock }
}
