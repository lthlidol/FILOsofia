import type { ReactNode } from 'react'

interface PlannedNoticeProps {
  stage: string
  children: ReactNode
}

/**
 * Aviso honesto de que a seção ainda não foi implementada.
 * Regra do projeto: nunca simular uma funcionalidade que não existe.
 */
export function PlannedNotice({ stage, children }: PlannedNoticeProps) {
  return (
    <section className="card notice" role="status">
      <p className="notice-tag">Em construção · {stage}</p>
      <div className="notice-body">{children}</div>
    </section>
  )
}
