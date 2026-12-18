import { useEffect, useState } from 'react'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { getExercise } from '../data/exercises/catalog'
import { getLessonMeta } from '../data/library/catalog'
import { useStudySummary } from '../features/progress/useStudySummary'
import { formatTime } from '../utils/date'
import { getDailyQuestion, type DailyQuestion } from '../data/dailyQuestion'

const SHORTCUTS = [
  { to: '/biblioteca', title: 'Biblioteca', text: 'Aulas por período e por área da filosofia.' },
  { to: '/exercicios', title: 'Exercícios', text: 'Questões reflexivas que pedem justificativa.' },
  { to: '/caderno', title: 'Caderno', text: 'Suas anotações pessoais, guardadas no aparelho.' },
  { to: '/professor', title: 'Professor de IA', text: 'Conversa com um modelo local (opcional).' },
]

function DailyQuestionCard() {
  const [daily, setDaily] = useState<DailyQuestion | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let active = true
    getDailyQuestion()
      .then((q) => active && setDaily(q))
      .catch(() => active && setFailed(true))
    return () => {
      active = false
    }
  }, [])

  if (failed) return null
  return (
    <section className="card daily" aria-labelledby="questao-do-dia" aria-busy={!daily}>
      <h2 id="questao-do-dia" className="notice-tag">Questão do dia</h2>
      {daily ? (
        <>
          <p className="daily-question">{daily.question}</p>
          <p className="muted">
            Para pensar com mais base: <Link to={`/biblioteca/${daily.lessonId}`}>{daily.lessonTitle}</Link>
          </p>
        </>
      ) : (
        <p className="muted">Carregando…</p>
      )}
    </section>
  )
}

/** "Continuar de onde parou": última aula aberta e último rascunho de exercício. */
function ContinueCard() {
  const { state } = useStudySummary(1)
  // Se o armazenamento local falhar, o Início continua funcionando sem este cartão.
  if (state.kind !== 'ready') return null
  const { lastLesson, lastDraft, lessons } = state.data
  const lessonMeta = lastLesson ? getLessonMeta(lastLesson.lessonId) : undefined
  const exercise = lastDraft ? getExercise(lastDraft.exerciseId) : undefined

  return (
    <section className="card" aria-labelledby="continuar">
      <h2 id="continuar" className="card-title">Continuar de onde parou</h2>
      {!lessonMeta && !exercise ? (
        <p className="muted">
          Você ainda não abriu nenhuma aula. Que tal começar pela <Link to="/biblioteca">Biblioteca</Link>?
        </p>
      ) : (
        <ul className="bullet-list">
          {lessonMeta && lastLesson ? (
            <li>
              Última aula: <Link to={`/biblioteca/${lessonMeta.id}`}>{lessonMeta.title}</Link>{' '}
              <span className="muted">— {lastLesson.completedAt ? 'concluída' : 'em andamento'}, acessada em {formatTime(lastLesson.lastOpenedAt)}</span>
            </li>
          ) : null}
          {exercise && lastDraft ? (
            <li>
              Rascunho: <Link to={`/exercicios/${exercise.id}`}>{exercise.title}</Link>{' '}
              <span className="muted">— editado em {formatTime(lastDraft.updatedAt)}</span>
            </li>
          ) : null}
        </ul>
      )}
      {lessons.length > 0 ? (
        <p className="muted">
          <Link to="/progresso">Ver seu progresso</Link>
        </p>
      ) : null}
    </section>
  )
}

export function HomePage() {
  return (
    <>
      <PageHeader
        title="Início"
        subtitle="Explicar, contextualizar, relacionar, questionar e argumentar."
      />

      <DailyQuestionCard />

      <nav aria-label="Atalhos">
        <ul className="grid shortcuts">
          {SHORTCUTS.map((s) => (
            <li key={s.to}>
              <Link to={s.to} className="card card-link">
                <h2 className="card-title">{s.title}</h2>
                <p className="muted">{s.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ContinueCard />
    </>
  )
}
