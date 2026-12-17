import { useEffect, type ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  subtitle?: ReactNode
}

/** Título da página. Também atualiza o título da aba do navegador. */
export function PageHeader({ title, subtitle }: PageHeaderProps) {
  useEffect(() => {
    document.title = title === 'Início' ? 'Filosofia' : `${title} · Filosofia`
  }, [title])
  return (
    <header className="page-header">
      <h1>{title}</h1>
      {subtitle ? <p className="page-subtitle">{subtitle}</p> : null}
    </header>
  )
}
