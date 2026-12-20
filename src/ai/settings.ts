import { useSyncExternalStore } from 'react'
import { DEFAULT_OLLAMA_URL } from './address'

/**
 * Configuração da IA. Fica no localStorage, e NÃO no backup, porque é própria
 * de cada aparelho: o endereço no notebook (localhost) é diferente do endereço
 * no celular (o IP do notebook na rede).
 */
export interface AiSettings {
  baseUrl: string
  /** Nome exato do modelo no Ollama (ex.: "nome:tag"). Vazio = ainda não escolhido. */
  model: string
}

const KEY = 'filosofia.ia'
const DEFAULTS: AiSettings = { baseUrl: DEFAULT_OLLAMA_URL, model: '' }
const listeners = new Set<() => void>()
let cache: AiSettings | null = null

export function getAiSettings(): AiSettings {
  if (cache) return cache
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<AiSettings> | null
    cache = {
      baseUrl: typeof raw?.baseUrl === 'string' && raw.baseUrl ? raw.baseUrl : DEFAULTS.baseUrl,
      model: typeof raw?.model === 'string' ? raw.model : DEFAULTS.model,
    }
  } catch {
    cache = { ...DEFAULTS }
  }
  return cache
}

export function saveAiSettings(next: AiSettings): void {
  cache = { ...next }
  try {
    localStorage.setItem(KEY, JSON.stringify(cache))
  } catch {
    // Sem localStorage (modo privado): vale só enquanto o app estiver aberto.
  }
  listeners.forEach((l) => l())
}

/** Usado nos testes. */
export function resetAiSettingsCache(): void {
  cache = null
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}

export function useAiSettings(): AiSettings {
  return useSyncExternalStore(subscribe, getAiSettings, getAiSettings)
}
