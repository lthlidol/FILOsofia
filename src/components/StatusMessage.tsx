import type { ReactNode } from 'react'

export type StatusKind = 'loading' | 'error' | 'empty' | 'success' | 'info'

interface StatusMessageProps {
  kind: StatusKind
  title?: string
  children?: ReactNode
  /** Botões ou links de ação (ex.: "Tentar novamente"). */
  actions?: ReactNode
}

const DEFAULT_TITLE: Record<StatusKind, string> = {
  loading: 'Carregando…',
  error: 'Algo deu errado',
  empty: 'Nada por aqui ainda',
  success: 'Pronto',
  info: 'Informação',
}

const ICON: Record<StatusKind, string> = {
  loading: '…',
  error: '!',
  empty: '○',
  success: '✓',
  info: 'i',
}

/**
 * Mensagem padronizada para os estados de carregamento, erro, vazio e sucesso.
 * Erros usam role="alert" (lidos imediatamente por leitores de tela);
 * os demais usam role="status" (lidos sem interromper).
 */
export function StatusMessage({ kind, title, children, actions }: StatusMessageProps) {
  return (
    <div className={`status status-${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      <span className="status-icon" aria-hidden="true">{ICON[kind]}</span>
      <div className="status-text">
        <p className="status-title">{title ?? DEFAULT_TITLE[kind]}</p>
        {children ? <div className="status-body">{children}</div> : null}
        {actions ? <div className="status-actions">{actions}</div> : null}
      </div>
    </div>
  )
}
