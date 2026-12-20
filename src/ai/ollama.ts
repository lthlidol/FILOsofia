/**
 * Cliente mínimo da API local do Ollama (https://github.com/ollama/ollama/blob/main/docs/api.md).
 * Sem bibliotecas: só fetch. As respostas do modelo são tratadas como texto
 * não confiável — nunca são executadas nem inseridas como HTML.
 */

export interface OllamaModel {
  name: string
  size: number
  parameterSize?: string
  quantization?: string
  family?: string
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export type AiErrorKind = 'unreachable' | 'timeout' | 'http' | 'model-missing' | 'invalid-response' | 'aborted'

export class AiError extends Error {
  readonly kind: AiErrorKind
  constructor(kind: AiErrorKind, message: string) {
    super(message)
    this.name = 'AiError'
    this.kind = kind
  }
}

const CHECK_TIMEOUT_MS = 6000

/**
 * Opções pensadas para computadores modestos:
 * - keep_alive: mantém o modelo na memória por 30 min (o padrão do Ollama são
 *   5 min; recarregar o modelo do disco pode levar um minuto);
 * - num_ctx: limita a "memória da conversa" a 4096 tokens, o suficiente para
 *   as 10 mensagens enviadas, com uso de RAM previsível.
 */
export const KEEP_ALIVE = '30m'
export const NUM_CTX = 4096
/** Tempo máximo sem receber nada do modelo. Em computadores lentos, carregar o modelo demora. */
export const STALL_TIMEOUT_MS = 180_000

async function request(url: string, init: RequestInit & { timeoutMs?: number } = {}): Promise<Response> {
  const ctrl = new AbortController()
  const outer = init.signal
  const onAbort = () => ctrl.abort()
  outer?.addEventListener('abort', onAbort)
  const timer = init.timeoutMs ? setTimeout(() => ctrl.abort('timeout'), init.timeoutMs) : undefined
  try {
    // O sinal externo continua ligado depois da resposta começar: é ele que
    // interrompe a leitura do corpo quando o estudante clica em "Parar".
    return await fetch(url, { ...init, signal: ctrl.signal })
  } catch {
    outer?.removeEventListener('abort', onAbort)
    if (outer?.aborted) throw new AiError('aborted', 'Interrompido.')
    if (ctrl.signal.aborted) throw new AiError('timeout', 'O Ollama demorou demais para responder.')
    throw new AiError('unreachable', `Não foi possível alcançar ${new URL(url).origin}.`)
  } finally {
    clearTimeout(timer)
  }
}

async function errorFrom(res: Response): Promise<AiError> {
  let detail = ''
  try {
    const body = (await res.json()) as { error?: unknown }
    if (typeof body.error === 'string') detail = body.error
  } catch {
    // corpo não é JSON
  }
  if (res.status === 404 && /model/i.test(detail)) {
    return new AiError('model-missing', 'O modelo escolhido não está instalado no Ollama.')
  }
  return new AiError('http', `O Ollama respondeu com erro ${res.status}${detail ? `: ${detail}` : ''}.`)
}

export async function getVersion(baseUrl: string, signal?: AbortSignal): Promise<string> {
  const res = await request(`${baseUrl}/api/version`, { signal, timeoutMs: CHECK_TIMEOUT_MS })
  if (!res.ok) throw await errorFrom(res)
  const body = (await res.json().catch(() => null)) as { version?: unknown } | null
  if (!body || typeof body.version !== 'string') {
    throw new AiError('invalid-response', 'O endereço respondeu, mas não parece ser o Ollama.')
  }
  return body.version
}

export async function listModels(baseUrl: string, signal?: AbortSignal): Promise<OllamaModel[]> {
  const res = await request(`${baseUrl}/api/tags`, { signal, timeoutMs: CHECK_TIMEOUT_MS })
  if (!res.ok) throw await errorFrom(res)
  const body = (await res.json().catch(() => null)) as { models?: unknown } | null
  if (!body || !Array.isArray(body.models)) throw new AiError('invalid-response', 'Resposta inesperada ao listar os modelos.')
  return body.models
    .filter((m): m is Record<string, unknown> => typeof m === 'object' && m !== null && typeof (m as { name?: unknown }).name === 'string')
    .map((m) => {
      const d = (typeof m.details === 'object' && m.details !== null ? m.details : {}) as Record<string, unknown>
      return {
        name: m.name as string,
        size: typeof m.size === 'number' ? m.size : 0,
        parameterSize: typeof d.parameter_size === 'string' ? d.parameter_size : undefined,
        quantization: typeof d.quantization_level === 'string' ? d.quantization_level : undefined,
        family: typeof d.family === 'string' ? d.family : undefined,
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}

export interface ConnectionInfo {
  version: string
  models: OllamaModel[]
}

/** Verifica se o Ollama responde e quais modelos estão instalados. */
export async function checkConnection(baseUrl: string, signal?: AbortSignal): Promise<ConnectionInfo> {
  const version = await getVersion(baseUrl, signal)
  const models = await listModels(baseUrl, signal)
  return { version, models }
}

export interface ChatOptions {
  baseUrl: string
  model: string
  messages: ChatMessage[]
  signal?: AbortSignal
  /** Recebe cada trecho de texto assim que chega. */
  onToken: (text: string) => void
  stallTimeoutMs?: number
}

/**
 * Conversa com o modelo, recebendo a resposta aos poucos (streaming NDJSON).
 * Retorna o texto completo.
 */
export async function streamChat({ baseUrl, model, messages, signal, onToken, stallTimeoutMs = STALL_TIMEOUT_MS }: ChatOptions): Promise<string> {
  const ctrl = new AbortController()
  const onAbort = () => ctrl.abort()
  signal?.addEventListener('abort', onAbort)
  let stalled = false
  let timer: ReturnType<typeof setTimeout> | undefined
  const arm = () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      stalled = true
      ctrl.abort()
    }, stallTimeoutMs)
  }

  const fail = (e: unknown): never => {
    if (e instanceof AiError && e.kind !== 'aborted' && e.kind !== 'unreachable') throw e
    if (stalled) throw new AiError('timeout', 'O modelo ficou tempo demais sem responder. O computador pode estar sobrecarregado ou o modelo ser grande demais para ele.')
    if (signal?.aborted) throw new AiError('aborted', 'Resposta interrompida.')
    if (e instanceof AiError) throw e
    throw new AiError('unreachable', 'A conexão com o Ollama caiu durante a resposta.')
  }

  let full = ''
  try {
    arm()
    const res = await request(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, messages, stream: true, keep_alive: KEEP_ALIVE, options: { num_ctx: NUM_CTX } }),
      signal: ctrl.signal,
    }).catch(fail)
    if (!res.ok) throw await errorFrom(res)
    if (!res.body) throw new AiError('invalid-response', 'O Ollama não enviou a resposta.')

    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''
    const handleLine = (line: string): boolean => {
      if (!line.trim()) return false
      let obj: { message?: { content?: unknown }; error?: unknown; done?: unknown }
      try {
        obj = JSON.parse(line)
      } catch {
        throw new AiError('invalid-response', 'Resposta do Ollama em formato inesperado.')
      }
      if (typeof obj.error === 'string') throw new AiError('http', `Erro do Ollama: ${obj.error}`)
      const piece = obj.message?.content
      if (typeof piece === 'string' && piece) {
        full += piece
        onToken(piece)
      }
      return obj.done === true
    }

    for (;;) {
      const { value, done } = await reader.read().catch(fail)
      if (done) break
      arm()
      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''
      for (const line of lines) if (handleLine(line)) return full
    }
    handleLine(buffer)
    return full
  } catch (e) {
    return fail(e)
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', onAbort)
  }
}
