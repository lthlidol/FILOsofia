import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { StatusMessage } from '../components/StatusMessage'
import { useCreateNote } from '../features/notebook/useCreateNote'
import { PageHeader } from '../components/PageHeader'
import { ReviewNotice } from '../components/ReviewNotice'
import { getEntry } from '../data/dictionary'
import { getLessonMeta } from '../data/library/catalog'
import { getPhilosopher } from '../data/philosophers'

function BackLink() {
  return (
    <p className="back-link">
      <Link to="/dicionario">← Dicionário</Link>
    </p>
  )
}

function NoteButton({ conceptId }: { conceptId: string }) {
  const creator = useCreateNote()
  return (
    <div className="form-actions">
      <Button variant="secondary" onClick={() => void creator.create({ conceptId })} busy={creator.busy}>
        Anotar sobre este conceito
      </Button>
      {creator.error ? (
        <StatusMessage kind="error" title="Não foi possível criar a anotação"><p>{creator.error}</p></StatusMessage>
      ) : null}
    </div>
  )
}

export function DictionaryEntryPage({ id }: { id: string }) {
  const entry = getEntry(id)
  if (!entry) {
    return (
      <>
        <BackLink />
        <PageHeader title="Termo não encontrado" />
        <p>Este termo ainda não está no dicionário.</p>
      </>
    )
  }

  return (
    <article>
      <BackLink />
      <PageHeader title={entry.term} subtitle={entry.original} />
      <p className="lead">{entry.short}</p>
      <ReviewNotice review={{ status: 'rascunho-ia', date: '2026-12-17' }} />

      <h2>Explicação</h2>
      {entry.long.map((p) => <p key={p}>{p}</p>)}

      <h2>Exemplo do cotidiano</h2>
      <p>{entry.example}</p>

      {entry.related.length > 0 ? (
        <>
          <h2>Conceitos relacionados</h2>
          <ul className="tag-list">
            {entry.related.map((r) => (
              <li key={r}>
                <Link to={`/dicionario/${r}`} className="tag tag-link">{getEntry(r)?.term ?? r}</Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {entry.philosophers.length > 0 ? (
        <>
          <h2>Autores associados</h2>
          <ul className="people-list">
            {entry.philosophers.map((pid) => {
              const p = getPhilosopher(pid)
              return p ? <li key={pid}><strong>{p.name}</strong> <span className="muted">({p.dates})</span></li> : null
            })}
          </ul>
        </>
      ) : null}

      <h2>Onde estudar</h2>
      <ul className="bullet-list">
        {entry.lessons.map((lid) => (
          <li key={lid}><Link to={`/biblioteca/${lid}`}>{getLessonMeta(lid)?.title ?? lid}</Link></li>
        ))}
      </ul>

      <NoteButton conceptId={entry.id} />
    </article>
  )
}
