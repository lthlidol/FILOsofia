import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { StatusMessage } from '../components/StatusMessage'
import { EXERCISES } from '../data/exercises/catalog'
import { LESSONS } from '../data/library/catalog'
import { describeHistory } from '../features/progress/summary'
import { useStudySummary } from '../features/progress/useStudySummary'
import { formatDate, formatTime } from '../utils/date'

export function ProgressPage() {
  const { state, retry } = useStudySummary(30)

  return (
    <>
      <PageHeader title="Progresso" subtitle="Aulas iniciadas e concluídas, exercícios e histórico." />
      <p className="muted">
        Isto é só um registro do que você já fez, guardado neste aparelho. Não há pontuação: o
        progresso em filosofia não se mede por números.
      </p>

      {state.kind === 'loading' ? <StatusMessage kind="loading" title="Carregando progresso…" /> : null}
      {state.kind === 'error' ? (
        <StatusMessage kind="error" title="Não foi possível ler o progresso" actions={<Button onClick={retry}>Tentar novamente</Button>}>
          <p>{state.message}</p>
        </StatusMessage>
      ) : null}

      {state.kind === 'ready' ? <ProgressContent data={state.data} /> : null}
    </>
  )
}

function ProgressContent({ data }: { data: import('../features/progress/summary').StudySummary }) {
  const started = data.lessons.length
  const completed = data.lessons.filter((l) => l.completedAt).length
  const answersDone = data.answers.filter((a) => a.status === 'concluida').length
  const drafts = data.answers.filter((a) => a.status === 'rascunho').length
  const byLesson = new Map(data.lessons.map((l) => [l.lessonId, l]))

  return (
    <>
      <section aria-labelledby="resumo">
        <h2 id="resumo">Resumo</h2>
        <dl className="stats">
          <div><dt>Aulas iniciadas</dt><dd>{started} de {LESSONS.length}</dd></div>
          <div><dt>Aulas concluídas</dt><dd>{completed} de {LESSONS.length}</dd></div>
          <div><dt>Exercícios concluídos</dt><dd>{answersDone} de {EXERCISES.length}</dd></div>
          <div><dt>Rascunhos de exercícios</dt><dd>{drafts}</dd></div>
          <div><dt>Anotações</dt><dd>{data.notesCount}</dd></div>
        </dl>
      </section>

      <section aria-labelledby="aulas">
        <h2 id="aulas">Aulas</h2>
        <ul className="progress-list">
          {LESSONS.map((l) => {
            const p = byLesson.get(l.id)
            const status = p?.completedAt
              ? `Concluída em ${formatDate(p.completedAt)}`
              : p
                ? `Iniciada · último acesso em ${formatTime(p.lastOpenedAt)}`
                : 'Não iniciada'
            return (
              <li key={l.id}>
                <Link to={`/biblioteca/${l.id}`}>{l.title}</Link>
                <span className={`progress-status${p?.completedAt ? ' is-done' : ''}`}>{status}</span>
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="historico">
        <h2 id="historico">Histórico recente</h2>
        {data.history.length === 0 ? (
          <StatusMessage kind="empty" title="Nada registrado ainda">
            <p>Abra uma aula, conclua um exercício ou crie uma anotação para começar o histórico.</p>
          </StatusMessage>
        ) : (
          <ol className="history-list">
            {data.history.map((h) => {
              const d = describeHistory(h)
              return (
                <li key={h.id ?? `${h.type}-${h.at}`}>
                  <time dateTime={h.at} className="muted">{formatTime(h.at)}</time>{' '}
                  {d.to ? <Link to={d.to}>{d.text}</Link> : d.text}
                </li>
              )
            })}
          </ol>
        )}
      </section>
    </>
  )
}
