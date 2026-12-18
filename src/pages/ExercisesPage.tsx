import { useEffect, useState } from 'react'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { StatusMessage } from '../components/StatusMessage'
import { listAnswers } from '../database/answers'
import type { AnswerStatus } from '../database/db'
import { EXERCISES } from '../data/exercises/catalog'
import { KIND_LABEL } from '../data/exercises/criteria'
import { getLessonMeta } from '../data/library/catalog'
import { LEVEL_LABEL } from '../data/taxonomy'

const STATUS_LABEL: Record<AnswerStatus | 'nao-iniciado', string> = {
  'nao-iniciado': 'Não iniciado',
  rascunho: 'Em andamento',
  concluida: 'Concluído',
}

export function ExercisesPage() {
  const [status, setStatus] = useState<Record<string, AnswerStatus> | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    listAnswers()
      .then((answers) => active && setStatus(Object.fromEntries(answers.map((a) => [a.exerciseId, a.status]))))
      .catch((e: Error) => active && setError(e.message))
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <PageHeader
        title="Exercícios"
        subtitle="Situações para analisar com tese, justificativa e objeções. Não há resposta única."
      />
      {error ? (
        <StatusMessage kind="error" title="Não foi possível ler suas respostas salvas">
          <p>{error} Os exercícios continuam disponíveis, mas o andamento não pôde ser exibido.</p>
        </StatusMessage>
      ) : null}
      <ul className="grid">
        {EXERCISES.map((ex) => {
          const st = status?.[ex.id] ?? 'nao-iniciado'
          return (
            <li key={ex.id}>
              <Link to={`/exercicios/${ex.id}`} className="card card-link">
                <p className="card-kicker">{KIND_LABEL[ex.kind]}</p>
                <h2 className="card-title">{ex.title}</h2>
                <p className="muted">{ex.lessons.map((l) => getLessonMeta(l)?.title ?? l).join(' · ')}</p>
                <p className="card-meta">
                  {LEVEL_LABEL[ex.level]}
                  {status ? <> · <span className={`progress-label progress-${st}`}>{STATUS_LABEL[st]}</span></> : null}
                </p>
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}
