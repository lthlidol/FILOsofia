import { describe, expect, it, vi } from 'vitest'
import { validateAddress } from '../src/ai/address'
import { diagnose } from '../src/ai/diagnose'
import { noteFromAnswer } from '../src/ai/noteFromAnswer'
import { AiError, checkConnection, streamChat } from '../src/ai/ollama'
import { BASE_PROMPT, MODES, systemPrompt } from '../src/ai/prompts'
import { getAiSettings, resetAiSettingsCache, saveAiSettings } from '../src/ai/settings'
import { HISTORY_LIMIT, buildRequest, type TutorMessage } from '../src/ai/useTutorChat'
import { installFakeOllama, ndjson } from './fakeOllama'

describe('endereço do Ollama', () => {
  it.each([
    ['http://localhost:11434', 'http://localhost:11434'],
    ['localhost:11434', 'http://localhost:11434'],
    ['http://127.0.0.1:11434/', 'http://127.0.0.1:11434'],
    ['http://192.168.0.10:11434', 'http://192.168.0.10:11434'],
    ['http://10.0.0.5:11434', 'http://10.0.0.5:11434'],
    ['http://172.20.1.2:11434', 'http://172.20.1.2:11434'],
    ['http://meu-notebook.local:11434', 'http://meu-notebook.local:11434'],
    ['http://notebook:11434', 'http://notebook:11434'],
  ])('aceita endereço local %s', (input, url) => {
    expect(validateAddress(input)).toMatchObject({ ok: true, url })
  })

  it.each([
    ['', /Informe/],
    ['http://8.8.8.8:11434', /rede local/],
    ['https://meu-servidor.com', /rede local/],
    ['http://172.32.0.1', /rede local/],
    ['ftp://localhost', /http/],
    ['http://user:senha@localhost:11434', /senha/],
    ['http://localhost:11434/api', /sem caminho/],
    ['http://a b', /inválido/],
  ])('recusa %s', (input, msg) => {
    const r = validateAddress(input)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toMatch(msg)
  })

  it('identifica localhost', () => {
    expect(validateAddress('http://localhost:11434')).toMatchObject({ isLoopback: true })
    expect(validateAddress('http://192.168.0.2:11434')).toMatchObject({ isLoopback: false })
  })
})

describe('configuração da IA', () => {
  it('tem padrão, salva e relê do localStorage', () => {
    expect(getAiSettings()).toEqual({ baseUrl: 'http://localhost:11434', model: '' })
    saveAiSettings({ baseUrl: 'http://192.168.0.9:11434', model: 'modelo:tag' })
    resetAiSettingsCache()
    expect(getAiSettings()).toEqual({ baseUrl: 'http://192.168.0.9:11434', model: 'modelo:tag' })
  })

  it('ignora valor corrompido', () => {
    localStorage.setItem('filosofia.ia', '{quebrado')
    expect(getAiSettings().baseUrl).toBe('http://localhost:11434')
  })
})

describe('cliente do Ollama', () => {
  const base = 'http://localhost:11434'

  it('verifica a conexão e lista os modelos', async () => {
    installFakeOllama({ version: '0.9.9', models: [{ name: 'b:1', size: 2e9, details: { parameter_size: '3B', quantization_level: 'Q4_K_M' } }, { name: 'a:1' }] })
    const info = await checkConnection(base)
    expect(info.version).toBe('0.9.9')
    expect(info.models.map((m) => m.name)).toEqual(['a:1', 'b:1'])
    expect(info.models[1]).toMatchObject({ parameterSize: '3B', quantization: 'Q4_K_M', size: 2e9 })
  })

  it('servidor desligado vira erro "unreachable"', async () => {
    await expect(checkConnection(base)).rejects.toMatchObject({ kind: 'unreachable' })
  })

  it('outro serviço no endereço vira "invalid-response"', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('<html>', { status: 200 })))
    await expect(checkConnection(base)).rejects.toMatchObject({ kind: 'invalid-response' })
  })

  it('recebe a resposta aos poucos, mesmo com linhas partidas entre pedaços', async () => {
    const lines = ndjson(['Olá, ', 'estudante', '!']).join('')
    const { calls } = installFakeOllama({ rawChunks: [lines.slice(0, 30), lines.slice(30, 75), lines.slice(75)] })
    const pieces: string[] = []
    const full = await streamChat({ baseUrl: base, model: 'm:1', messages: [{ role: 'user', content: 'oi' }], onToken: (p) => pieces.push(p) })
    expect(full).toBe('Olá, estudante!')
    expect(pieces).toEqual(['Olá, ', 'estudante', '!'])
    expect(calls.at(-1)?.body).toMatchObject({ model: 'm:1', stream: true, keep_alive: '30m', options: { num_ctx: 4096 }, messages: [{ role: 'user', content: 'oi' }] })
  })

  it('modelo não instalado vira "model-missing"', async () => {
    installFakeOllama({ chatStatus: 404, chatError: 'model "x" not found, try pulling it first' })
    await expect(streamChat({ baseUrl: base, model: 'x', messages: [], onToken: () => {} })).rejects.toMatchObject({ kind: 'model-missing' })
  })

  it('erro no meio da resposta é informado', async () => {
    installFakeOllama({ rawChunks: [ndjson(['a'])[0], JSON.stringify({ error: 'sem memória' }) + '\n'] })
    await expect(streamChat({ baseUrl: base, model: 'm', messages: [], onToken: () => {} })).rejects.toThrow(/sem memória/)
  })

  it('"Parar" interrompe com erro "aborted"', async () => {
    installFakeOllama({ reply: ['começo '], hang: true })
    const ctrl = new AbortController()
    const p = streamChat({ baseUrl: base, model: 'm', messages: [], signal: ctrl.signal, onToken: () => ctrl.abort() })
    await expect(p).rejects.toMatchObject({ kind: 'aborted' })
  })

  it('modelo travado vira "timeout"', async () => {
    installFakeOllama({ reply: ['x'], hang: true })
    await expect(streamChat({ baseUrl: base, model: 'm', messages: [], onToken: () => {}, stallTimeoutMs: 60 })).rejects.toMatchObject({ kind: 'timeout' })
  })
})

describe('instruções pedagógicas', () => {
  it('a instrução-base contém os cuidados da especificação', () => {
    expect(BASE_PROMPT).toMatch(/português brasileiro/)
    expect(BASE_PROMPT).toMatch(/Não invente citações/)
    expect(BASE_PROMPT).toMatch(/Não concorde automaticamente/)
    expect(BASE_PROMPT).toMatch(/hedonismo implica niilismo/)
    expect(BASE_PROMPT).toMatch(/nunca pela concordância/)
  })

  it('há cinco modos, cada um com instrução própria', () => {
    expect(MODES.map((m) => m.id)).toEqual(['professor', 'socratico', 'debatedor', 'contextualizador', 'avaliador'])
    for (const m of MODES) {
      const sp = systemPrompt(m.id, 'curta')
      expect(sp.startsWith(BASE_PROMPT)).toBe(true)
      expect(sp).toContain(m.instruction)
      expect(sp).toMatch(/até 150 palavras/)
    }
    expect(systemPrompt('professor', 'aprofundada')).toMatch(/até 500 palavras/)
    expect(systemPrompt('avaliador', 'curta')).toMatch(/Não dê nota/)
  })

  it('envia só a conversa recente, sem respostas com erro', () => {
    const msgs: TutorMessage[] = Array.from({ length: 14 }, (_, i) => ({
      id: i, role: i % 2 ? 'assistant' : 'user', content: `m${i}`, mode: 'professor', depth: 'curta', model: 'm', at: '', status: i === 13 ? 'error' : 'done',
    }))
    const req = buildRequest(msgs, 'nova', 'socratico', 'curta')
    expect(req[0].role).toBe('system')
    expect(req[0].content).toContain('Modo SOCRÁTICO')
    expect(req).toHaveLength(1 + HISTORY_LIMIT + 1)
    expect(req.at(-1)).toEqual({ role: 'user', content: 'nova' })
    expect(req.some((m) => m.content === 'm13')).toBe(false)
  })
})

describe('diagnóstico e anotação', () => {
  it('explica que localhost no celular é o próprio celular', () => {
    const d = diagnose(new AiError('unreachable', 'x'), 'http://localhost:11434')
    expect(d.steps.join(' ')).toMatch(/"localhost" é o próprio celular/)
  })

  it('a anotação identifica a resposta como gerada por IA', () => {
    const base = { mode: 'debatedor' as const, depth: 'curta' as const, model: 'mod:1', at: new Date().toISOString(), status: 'done' as const }
    const n = noteFromAnswer({ ...base, id: 1, role: 'user', content: 'A mentira é sempre errada?' }, { ...base, id: 2, role: 'assistant', content: 'Kant diria…' })
    expect(n.title).toBe('Professor de IA: A mentira é sempre errada?')
    expect(n.body).toMatch(/GERADA POR IA — modelo mod:1, modo Debatedor/)
    expect(n.body).toMatch(/Kant diria…/)
  })
})
