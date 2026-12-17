import { useRef, useState } from 'react'
import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { ReviewNotice } from '../components/ReviewNotice'
import { StatusMessage } from '../components/StatusMessage'
import { TextField } from '../components/TextField'
import { getEntry } from '../data/dictionary'
import { getExercise } from '../data/exercises/catalog'
import { KIND_LABEL, SELF_CHECK } from '../data/exercises/criteria'
import { getLessonMeta } from '../data/library/catalog'
import { LEVEL_LABEL } from '../data/taxonomy'
import { useExerciseAnswer, type SaveState } from '../features/exercises/useExerciseAnswer'
import type { Exercise } from '../types/content'
import { countWords, emptyPrompts, structuralFeedback } from '../utils/feedback'

function BackLink() {
  return (
    <p className="back-link">
      <Link to="/exercicios">← Exercícios</Link>
    </p>
  )
}

function formatTime(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}

function SaveIndicator({ state, onRetry }: { state: SaveState; onRetry: () => void }) {
  if (state.kind === 'error') {
    return (
      <StatusMessage
        kind="error"
        title="Sua resposta não foi salva"
        actions={<Button onClick={onRetry}>Tentar salvar de novo</Button>}
      >
        <p>{state.message} O texto continua na tela; se o problema persistir, copie-o antes de sair.</p>
      </StatusMessage>
    )
  }
  const text = {
    idle: 'Sua resposta é salva automaticamente neste aparelho.',
    pending: 'Alterações ainda não salvas…',
    saving: 'Salvando…',
    saved: state.kind === 'saved' ? `Salvo neste aparelho em ${formatTime(state.at)}.` : '',
  }[state.kind]
  return <p className="save-indicator muted" role="status">{text}</p>
}

export function ExercisePage({ id }: { id: string }) {
  const exercise = getExercise(id)
  if (!exercise) {
    return (
      <>
        <BackLink />
        <PageHeader title="Exercício não encontrado" />
        <p>Não existe um exercício com este endereço.</p>
      </>
    )
  }
  return <ExerciseView exercise={exercise} />
}

function ExerciseView({ exercise }: { exercise: Exercise }) {
  const a = useExerciseAnswer(exercise.id)
  const [missing, setMissing] = useState<string[]>([])
  const [confirmDelete, setConfirmDelete] = useState(false)
  const feedbackRef = useRef<HTMLElement>(null)
  const done = a.answer?.status === 'concluida'

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const empty = emptyPrompts(exercise, a.fields)
    setMissing(empty)
    if (empty.length > 0) {
      document.getElementById(`campo-${empty[0]}`)?.querySelector('textarea')?.focus()
      return
    }
    if (await a.submit()) {
      requestAnimationFrame(() => feedbackRef.current?.focus())
    }
  }

  return (
    <article className="exercise">
      <BackLink />
      <PageHeader title={exercise.title} subtitle={`${KIND_LABEL[exercise.kind]} · ${LEVEL_LABEL[exercise.level]}`} />
      <ReviewNotice review={exercise.review} />

      <section className="card scenario" aria-labelledby="situacao">
        <h2 id="situacao" className="notice-tag">Situação (fictícia)</h2>
        {exercise.scenario.map((p) => <p key={p}>{p}</p>)}
      </section>

      <section aria-labelledby="antes">
        <h2 id="antes">Para se apoiar</h2>
        <ul className="bullet-list">
          {exercise.lessons.map((l) => (
            <li key={l}>Aula: <Link to={`/biblioteca/${l}`}>{getLessonMeta(l)?.title ?? l}</Link></li>
          ))}
        </ul>
        <ul className="tag-list">
          {exercise.concepts.map((c) => (
            <li key={c}><Link to={`/dicionario/${c}`} className="tag tag-link">{getEntry(c)?.term ?? c}</Link></li>
          ))}
        </ul>
      </section>

      {!a.loaded ? <StatusMessage kind="loading" title="Carregando sua resposta…" /> : null}
      {a.loadError ? (
        <StatusMessage kind="error" title="Não foi possível ler sua resposta salva">
          <p>{a.loadError} Você pode responder, mas talvez não seja possível salvar.</p>
        </StatusMessage>
      ) : null}

      {a.loaded ? (
        <form className="exercise-form" onSubmit={onSubmit} noValidate aria-labelledby="sua-resposta">
          <h2 id="sua-resposta">Sua resposta</h2>
          <p className="muted">
            Não há resposta única. O importante é a qualidade do raciocínio: tese clara, razões e objeções.
          </p>
          {exercise.prompts.map((p, i) => (
            <div key={p.id} id={`campo-${p.id}`}>
              <TextField
                multiline
                label={`${i + 1}. ${p.label}`}
                hint={p.hint}
                value={a.fields[p.id] ?? ''}
                onChange={(e) => a.setField(p.id, e.target.value)}
                error={missing.includes(p.id) && !(a.fields[p.id] ?? '').trim() ? 'Responda esta parte para concluir.' : undefined}
                rows={4}
              />
            </div>
          ))}

          <SaveIndicator state={a.saveState} onRetry={() => void a.retrySave()} />

          <div className="form-actions">
            <Button type="submit" busy={a.saveState.kind === 'saving'}>
              {done ? 'Concluir nova versão' : 'Concluir e ver retorno'}
            </Button>
          </div>
          {missing.length > 0 && emptyPrompts(exercise, a.fields).length > 0 ? (
            <p className="field-error" role="alert">
              Faltam {emptyPrompts(exercise, a.fields).length} parte(s) para concluir.
            </p>
          ) : null}
        </form>
      ) : null}

      {done && a.answer ? (
        <section ref={feedbackRef} tabIndex={-1} className="feedback" aria-labelledby="retorno">
          <h2 id="retorno">Retorno</h2>
          <Feedback exercise={exercise} fields={a.answer.fields} />

          <h3>Autoavaliação</h3>
          <p className="muted">Releia sua resposta e marque o que você considera cumprido. Isso fica salvo.</p>
          <ul className="checklist">
            {SELF_CHECK.map((c) => (
              <li key={c.id}>
                <label className="check">
                  <input type="checkbox" checked={a.selfCheck.includes(c.id)} onChange={() => a.toggleCheck(c.id)} />
                  <span>{c.label}</span>
                </label>
              </li>
            ))}
          </ul>

          <h3>Perspectivas para comparar</h3>
          <p className="muted">
            Leituras possíveis, não gabaritos. Compare com a sua: concorda, discorda, o que elas deixam de fora?
          </p>
          {exercise.perspectives.map((p) => (
            <div key={p.title} className="relation">
              <h4>{p.title}</h4>
              <p>{p.text}</p>
            </div>
          ))}

          <h3>Armadilhas conceituais deste tema</h3>
          <ul className="bullet-list">
            {exercise.pitfalls.map((p) => <li key={p}>{p}</li>)}
          </ul>

          {a.answer.revisions.length > 0 ? (
            <>
              <h3>Versões concluídas</h3>
              <ul className="bullet-list">
                {a.answer.revisions.map((r, i) => (
                  <li key={r.submittedAt}>
                    <details>
                      <summary>
                        {i === 0 ? 'Versão atual' : `Versão ${a.answer!.revisions.length - i}`} — {formatTime(r.submittedAt)}
                      </summary>
                      <dl className="revision">
                        {exercise.prompts.map((p) => (
                          <div key={p.id}>
                            <dt>{p.label}</dt>
                            <dd>{r.fields[p.id] || '—'}</dd>
                          </div>
                        ))}
                      </dl>
                    </details>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </section>
      ) : null}

      {a.answer ? (
        <section className="danger-zone" aria-label="Apagar resposta">
          {confirmDelete ? (
            <div className="form-actions">
              <span>Apagar esta resposta e todas as versões? Não é possível desfazer.</span>
              <Button variant="danger" onClick={() => { void a.remove(); setConfirmDelete(false) }}>Sim, apagar</Button>
              <Button variant="secondary" onClick={() => setConfirmDelete(false)}>Cancelar</Button>
            </div>
          ) : (
            <Button variant="secondary" onClick={() => setConfirmDelete(true)}>Apagar minha resposta</Button>
          )}
        </section>
      ) : null}
    </article>
  )
}

function Feedback({ exercise, fields }: { exercise: Exercise; fields: Record<string, string> }) {
  const fb = structuralFeedback(exercise, fields)
  const short = fb.prompts.filter((p) => p.state !== 'desenvolvido')
  return (
    <>
      <StatusMessage kind="info" title="Retorno automático: só verifica a estrutura">
        <p>
          Esta verificação é feita no aparelho, sem IA. Ela não avalia se suas ideias são boas nem
          concorda ou discorda da sua posição. A análise do conteúdo virá com o professor de IA (Etapa 6).
        </p>
      </StatusMessage>
      <ul className="feedback-list">
        {fb.prompts.map((p) => (
          <li key={p.promptId} className={`fb fb-${p.state}`}>
            <span className="fb-icon" aria-hidden="true">{p.state === 'desenvolvido' ? '✓' : '!'}</span>
            <span>
              <strong>{p.label}</strong>{' '}
              {p.state === 'desenvolvido'
                ? `— desenvolvida (${p.words} palavras).`
                : `— resposta curta (${p.words} de cerca de ${p.minWords} palavras sugeridas). Vale acrescentar razões ou exemplos.`}
            </span>
          </li>
        ))}
      </ul>
      {short.length === 0 ? <p>Todas as partes foram desenvolvidas. Agora avalie o conteúdo com a lista abaixo.</p> : null}
      <p>
        {fb.conceptsUsed.length > 0
          ? `Conceitos da aula que você usou: ${fb.conceptsUsed.map((c) => getEntry(c)?.term ?? c).join(', ')}. `
          : 'Você não usou explicitamente nenhum dos conceitos sugeridos. '}
        {fb.conceptsNotUsed.length > 0
          ? `Talvez valha considerar: ${fb.conceptsNotUsed.map((c) => getEntry(c)?.term ?? c).join(', ')}.`
          : null}
      </p>
      <p className="muted">Total: {countWords(Object.values(fields).join(' '))} palavras.</p>
    </>
  )
}
