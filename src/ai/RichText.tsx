import { Fragment, type ReactNode } from 'react'

/**
 * Mostra o texto do modelo com formatação mínima e segura:
 * parágrafos, listas com "- " ou "1. " e **negrito**.
 * Nada é interpretado como HTML: o texto do modelo é conteúdo não confiável.
 */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : <Fragment key={i}>{part}</Fragment>,
  )
}

export function RichText({ text }: { text: string }) {
  const blocks = text.replace(/\r\n/g, '\n').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
  return (
    <>
      {blocks.map((block, i) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean)
        if (lines.every((l) => /^[-*•]\s+/.test(l))) {
          return <ul key={i} className="bullet-list">{lines.map((l, j) => <li key={j}>{inline(l.replace(/^[-*•]\s+/, ''))}</li>)}</ul>
        }
        if (lines.every((l) => /^\d+[.)]\s+/.test(l))) {
          return <ol key={i} className="number-list">{lines.map((l, j) => <li key={j}>{inline(l.replace(/^\d+[.)]\s+/, ''))}</li>)}</ol>
        }
        const clean = lines.map((l) => l.replace(/^#{1,6}\s+/, ''))
        return (
          <p key={i}>
            {clean.map((l, j) => <Fragment key={j}>{j > 0 ? <br /> : null}{inline(l)}</Fragment>)}
          </p>
        )
      })}
    </>
  )
}
