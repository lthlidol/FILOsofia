import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { ReferenceList } from '../components/ReferenceList'
import { ReviewNotice } from '../components/ReviewNotice'
import { StatusMessage } from '../components/StatusMessage'
import { getEntry } from '../data/dictionary'
import { exercisesForLesson } from '../data/exercises/catalog'
import { KIND_LABEL } from '../data/exercises/criteria'
import { getLessonMeta } from '../data/library/catalog'
import { loadLesson } from '../data/library/loadLesson'
import { getPhilosopher } from '../data/philosophers'
import { LEVEL_LABEL, areaLabel, periodLabel } from '../data/taxonomy'
import type { LessonBody } from '../types/content'
import { useCreateNote } from '../features/notebook/useCreateNote'
import { useLessonProgress } from '../features/progress/useLessonProgress'
import { formatDate } from '../utils/date'

type LoadState = { kind: 'loading' } | { kind: 'ready'; body: LessonBody } | { kind: 'error'; message: string }

function BackLink() {
  return (
    <p className="back-link">
      <Link to="/biblioteca">← Biblioteca</Link>
    </p>
  )
}

export function LessonPage({ id }: { id: string }) {
  const meta = getLessonMeta(id)
  const [state, setState] = useState<LoadState>({ kind: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const progress = useLessonProgress(id, Boolean(meta))

  useEffect(() => {
    if (!meta) return
    let active = true
    loadLesson(id)
      .then((body) => active && setState({ kind: 'ready', body }))
      .catch((e: unknown) => active && setState({ kind: 'error', message: e instanceof Error ? e.message : String(e) }))
    return () => {
      active = false
    }
  }, [id, meta, attempt])

  if (!meta) {
    return (
      <>
        <BackLink />
        <PageHeader title="Aula não encontrada" />
        <p>Não existe uma aula com este endereço.</p>
      </>
    )
  }

  return (
    <article className="lesson">
      <BackLink />
      <PageHeader title={meta.title} subtitle={meta.summary} />
      <ul className="tag-list lesson-tags" aria-label="Classificação">
        <li className="tag">{periodLabel(meta.period)}</li>
        {meta.areas.map((a) => <li key={a} className="tag">{areaLabel(a)}</li>)}
        <li className="tag">{LEVEL_LABEL[meta.level]}</li>
      </ul>
      <ReviewNotice review={meta.review} />

      {state.kind === 'loading' ? <StatusMessage kind="loading" title="Carregando a aula…" /> : null}
      {state.kind === 'error' ? (
        <StatusMessage
          kind="error"
          title="Não foi possível abrir a aula"
          actions={
            <Button
              onClick={() => {
                setState({ kind: 'loading' })
                setAttempt((n) => n + 1)
              }}
            >
              Tentar novamente
            </Button>
          }
        >
          <p>{state.message}</p>
        </StatusMessage>
      ) : null}
      {state.kind === 'ready' ? (
        <>
          <LessonContent id={id} body={state.body} />
          <LessonActions id={id} progress={progress} />
        </>
      ) : null}
    </article>
  )
}

function LessonContent({ id, body }: { id: string; body: LessonBody }) {
  const meta = getLessonMeta(id)!
  return (
    <>
      <section aria-labelledby="introducao">
        <h2 id="introducao">Introdução</h2>
        {body.intro.map((p) => <p key={p}>{p}</p>)}
      </section>

      <section aria-labelledby="aprofundamento">
        <h2 id="aprofundamento">Aprofundamento</h2>
        {body.deep.map((s) => (
          <section key={s.heading}>
            <h3>{s.heading}</h3>
            {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </section>
        ))}
      </section>

      <section aria-labelledby="contexto">
        <h2 id="contexto">Contexto histórico</h2>
        {body.context.map((p) => <p key={p}>{p}</p>)}
      </section>

      <section aria-labelledby="exemplos">
        <h2 id="exemplos">Exemplos do cotidiano</h2>
        <ul className="bullet-list">
          {body.examples.map((e) => <li key={e}>{e}</li>)}
        </ul>
      </section>

      {body.quotes.length > 0 ? (
        <section aria-labelledby="citacoes">
          <h2 id="citacoes">Citações</h2>
          {body.quotes.map((q) => (
            <figure key={q.text} className="quote">
              <blockquote><p>{q.text}</p></blockquote>
              <figcaption>
                — {q.author}, <cite>{q.source}</cite>
                {q.note ? <span className="quote-note">{q.note}</span> : null}
              </figcaption>
            </figure>
          ))}
        </section>
      ) : null}

      <section aria-labelledby="relacoes">
        <h2 id="relacoes">Relações com outras ideias</h2>
        {body.relations.map((r) => (
          <div key={r.title} className="relation">
            <h3>{r.lesson ? <Link to={`/biblioteca/${r.lesson}`}>{r.title}</Link> : r.title}</h3>
            <p>{r.text}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="conceitos">
        <h2 id="conceitos">Conceitos-chave</h2>
        <ul className="tag-list">
          {meta.concepts.map((c) => (
            <li key={c}>
              <Link to={`/dicionario/${c}`} className="tag tag-link">{getEntry(c)?.term ?? c}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="filosofos">
        <h2 id="filosofos">Filósofos relacionados</h2>
        <ul className="people-list">
          {meta.philosophers.map((pid) => {
            const p = getPhilosopher(pid)
            return p ? (
              <li key={pid}>
                <strong>{p.name}</strong> <span className="muted">({p.dates})</span> — {p.note}
              </li>
            ) : null
          })}
        </ul>
      </section>

      <section aria-labelledby="refletir" className="card reflect">
        <h2 id="refletir">Para refletir</h2>
        <p className="muted">Não há resposta única. Defenda uma posição, justifique e considere uma objeção.</p>
        <ol className="number-list">
          {body.questions.map((q) => <li key={q}>{q}</li>)}
        </ol>
      </section>

      <section aria-labelledby="exercicios">
        <h2 id="exercicios">Exercícios</h2>
        {exercisesForLesson(id).length > 0 ? (
          <ul className="bullet-list">
            {exercisesForLesson(id).map((ex) => (
              <li key={ex.id}>
                <Link to={`/exercicios/${ex.id}`}>{ex.title}</Link> <span className="muted">— {KIND_LABEL[ex.kind]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Ainda não há exercícios ligados a esta aula.</p>
        )}
      </section>

      <section aria-labelledby="referencias">
        <h2 id="referencias">Referências</h2>
        <ReferenceList references={body.references} />
      </section>
    </>
  )
}

function LessonActions({ id, progress }: { id: string; progress: ReturnType<typeof useLessonProgress> }) {
  const creator = useCreateNote()
  const completedAt = progress.progress?.completedAt
  return (
    <section aria-labelledby="seu-estudo" className="card lesson-actions">
      <h2 id="seu-estudo">Seu estudo</h2>
      <p className="muted" role="status">
        {completedAt ? `Você marcou esta aula como concluída em ${formatDate(completedAt)}.` : 'Aula ainda não marcada como concluída.'}
      </p>
      <div className="form-actions">
        <Button
          variant={completedAt ? 'secondary' : 'primary'}
          onClick={() => void progress.toggleCompleted()}
          busy={progress.busy}
          aria-pressed={Boolean(completedAt)}
        >
          {completedAt ? 'Desmarcar conclusão' : 'Marcar como concluída'}
        </Button>
        <Button variant="secondary" onClick={() => void creator.create({ lessonId: id })} busy={creator.busy}>
          Anotar sobre esta aula
        </Button>
      </div>
      {progress.error ? (
        <StatusMessage kind="error" title="O progresso não foi salvo"><p>{progress.error} A aula continua disponível.</p></StatusMessage>
      ) : null}
      {creator.error ? (
        <StatusMessage kind="error" title="Não foi possível criar a anotação"><p>{creator.error}</p></StatusMessage>
      ) : null}
    </section>
  )
}
