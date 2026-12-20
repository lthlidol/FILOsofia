import { useCallback, useEffect, useState } from 'react'
import { validateAddress } from './address'
import { diagnose, type Diagnosis } from './diagnose'
import { AiError, checkConnection, type ConnectionInfo } from './ollama'

export type ConnectionState =
  | { kind: 'checking' }
  | { kind: 'connected'; info: ConnectionInfo; modelInstalled: boolean }
  | { kind: 'disconnected'; diagnosis: Diagnosis }

/** Verifica a conexão com o Ollama ao abrir a tela e quando pedido. */
export function useConnection(baseUrl: string, model: string) {
  const [state, setState] = useState<ConnectionState>({ kind: 'checking' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const ctrl = new AbortController()
    const addr = validateAddress(baseUrl)
    const run = addr.ok
      ? checkConnection(addr.url, ctrl.signal).then((info) => ({
          kind: 'connected' as const,
          info,
          modelInstalled: info.models.some((m) => m.name === model),
        }))
      : Promise.resolve({ kind: 'disconnected' as const, diagnosis: { title: 'Endereço inválido', steps: [addr.error] } })
    run
      .then((s) => !ctrl.signal.aborted && setState(s))
      .catch((e: unknown) => {
        if (ctrl.signal.aborted || (e instanceof AiError && e.kind === 'aborted')) return
        setState({ kind: 'disconnected', diagnosis: diagnose(e, baseUrl, model) })
      })
    return () => ctrl.abort()
  }, [baseUrl, model, attempt])

  const retry = useCallback(() => {
    setState({ kind: 'checking' })
    setAttempt((n) => n + 1)
  }, [])

  return { state, retry }
}
