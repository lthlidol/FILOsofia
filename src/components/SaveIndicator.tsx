import { formatTime } from '../utils/date'
import { Button } from './Button'
import { StatusMessage } from './StatusMessage'

export type SaveState =
  | { kind: 'idle' }
  | { kind: 'pending' }
  | { kind: 'saving' }
  | { kind: 'saved'; at: string }
  | { kind: 'error'; message: string }

interface Props {
  state: SaveState
  onRetry: () => void
  /** Ex.: "Sua resposta" ou "A anotação". */
  what?: string
}

/** Mostra se o texto já foi salvo neste aparelho; em caso de erro, oferece tentar de novo. */
export function SaveIndicator({ state, onRetry, what = 'Sua resposta' }: Props) {
  if (state.kind === 'error') {
    return (
      <StatusMessage
        kind="error"
        title={`${what} não foi salva`}
        actions={<Button onClick={onRetry}>Tentar salvar de novo</Button>}
      >
        <p>{state.message} O texto continua na tela; se o problema persistir, copie-o antes de sair.</p>
      </StatusMessage>
    )
  }
  const text = {
    idle: `${what} é salva automaticamente neste aparelho.`,
    pending: 'Alterações ainda não salvas…',
    saving: 'Salvando…',
    saved: state.kind === 'saved' ? `Salvo neste aparelho em ${formatTime(state.at)}.` : '',
  }[state.kind]
  return <p className="save-indicator muted" role="status">{text}</p>
}
