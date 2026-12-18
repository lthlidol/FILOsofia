import { useEffect, useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { StatusMessage } from '../components/StatusMessage'
import { TextField } from '../components/TextField'
import { getEntry } from '../data/dictionary'
import { getLessonMeta } from '../data/library/catalog'
import type { Note } from '../database/db'
import { listNotes } from '../database/notes'
import { noteLabel } from '../features/notebook/noteLabel'
import { useCreateNote } from '../features/notebook/useCreateNote'
import { formatTime } from '../utils/date'
import { matches } from '../utils/search'

type State = { kind: 'loading' } | { kind: 'ready'; notes: Note[] } | { kind: 'error'; message: string }

export function NotebookPage() {
  const [state, setState] = useState<State>({ kind: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [query, setQuery] = useState('')
  const creator = useCreateNote()

  useEffect(() => {
    let active = true
    listNotes()
      .then((notes) => active && setState({ kind: 'ready', notes }))
      .catch((e: Error) => active && setState({ kind: 'error', message: e.message }))
    return () => {
      active = false
    }
  }, [attempt])

  const visible = useMemo(() => {
    if (state.kind !== 'ready') return []
    return state.notes.filter((n) => matches(query, [n.title, n.body]))
  }, [state, query])

  return (
    <>
      <PageHeader title="Caderno" subtitle="Anotações pessoais, guardadas apenas neste aparelho." />

      <div className="form-actions">
        <Button onClick={() => void creator.create()} busy={creator.busy}>Nova anotação</Button>
      </div>
      {creator.error ? (
        <StatusMessage kind="error" title="Não foi possível criar a anotação"><p>{creator.error}</p></StatusMessage>
      ) : null}

      {state.kind === 'loading' ? <StatusMessage kind="loading" title="Carregando anotações…" /> : null}
      {state.kind === 'error' ? (
        <StatusMessage
          kind="error"
          title="Não foi possível ler o caderno"
          actions={<Button onClick={() => { setState({ kind: 'loading' }); setAttempt((n) => n + 1) }}>Tentar novamente</Button>}
        >
          <p>{state.message}</p>
        </StatusMessage>
      ) : null}

      {state.kind === 'ready' && state.notes.length === 0 ? (
        <StatusMessage kind="empty" title="Nenhuma anotação ainda">
          <p>
            Crie uma anotação aqui ou use "Anotar sobre esta aula" dentro de uma aula ou de um termo do
            dicionário. Tudo fica salvo só neste aparelho.
          </p>
        </StatusMessage>
      ) : null}

      {state.kind === 'ready' && state.notes.length > 0 ? (
        <>
          <div role="search" aria-label="Busca no caderno">
            <TextField label="Buscar nas anotações" type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <p className="muted" role="status">
            {visible.length} de {state.notes.length} anotação(ões)
          </p>
          <ul className="note-list">
            {visible.map((n) => (
              <li key={n.id}>
                <Link to={`/caderno/${n.id}`} className="card card-link">
                  <h2 className="card-title">{noteLabel(n)}</h2>
                  <p className="muted">
                    Editada em {formatTime(n.updatedAt)}
                    {n.lessonId ? ` · Aula: ${getLessonMeta(n.lessonId)?.title ?? n.lessonId}` : ''}
                    {n.conceptId ? ` · Conceito: ${getEntry(n.conceptId)?.term ?? n.conceptId}` : ''}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </>
  )
}
