import { useId, useState } from 'react'
import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { SaveIndicator } from '../components/SaveIndicator'
import { StatusMessage } from '../components/StatusMessage'
import { TextField } from '../components/TextField'
import { DICTIONARY, getEntry } from '../data/dictionary'
import { LESSONS, getLessonMeta } from '../data/library/catalog'
import { noteLabel } from '../features/notebook/noteLabel'
import { useNote } from '../features/notebook/useNote'
import { navigate } from '../router'
import { formatTime } from '../utils/date'

function BackLink() {
  return (
    <p className="back-link">
      <Link to="/caderno">← Caderno</Link>
    </p>
  )
}

export function NotePage({ id }: { id: string }) {
  const n = useNote(id)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const lessonSel = useId()
  const conceptSel = useId()

  if (n.status === 'loading') {
    return (<><BackLink /><PageHeader title="Anotação" /><StatusMessage kind="loading" title="Carregando anotação…" /></>)
  }
  if (n.status === 'missing') {
    return (
      <>
        <BackLink />
        <PageHeader title="Anotação não encontrada" />
        <p>Ela pode ter sido apagada ou não existe neste aparelho.</p>
      </>
    )
  }
  if (n.status === 'error') {
    return (
      <>
        <BackLink />
        <PageHeader title="Anotação" />
        <StatusMessage kind="error" title="Não foi possível abrir a anotação"><p>{n.loadError}</p></StatusMessage>
      </>
    )
  }

  const { draft } = n
  return (
    <article>
      <BackLink />
      <PageHeader title={noteLabel(draft)} subtitle={n.note ? `Criada em ${formatTime(n.note.createdAt)}` : undefined} />

      <form className="note-form" onSubmit={(e) => { e.preventDefault(); void n.retrySave() }}>
        <TextField label="Título" value={draft.title} onChange={(e) => n.change({ title: e.target.value })} maxLength={120} />
        <TextField
          multiline
          label="Anotação"
          hint="Escreva com suas palavras. Cite a fonte quando copiar um trecho."
          value={draft.body}
          onChange={(e) => n.change({ body: e.target.value })}
          rows={12}
        />

        <div className="field">
          <label htmlFor={lessonSel} className="field-label">Aula relacionada (opcional)</label>
          <select id={lessonSel} className="field-input" value={draft.lessonId ?? ''} onChange={(e) => n.change({ lessonId: e.target.value || undefined })}>
            <option value="">Nenhuma</option>
            {LESSONS.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor={conceptSel} className="field-label">Conceito relacionado (opcional)</label>
          <select id={conceptSel} className="field-input" value={draft.conceptId ?? ''} onChange={(e) => n.change({ conceptId: e.target.value || undefined })}>
            <option value="">Nenhum</option>
            {DICTIONARY.map((d) => <option key={d.id} value={d.id}>{d.term}</option>)}
          </select>
        </div>

        {draft.lessonId || draft.conceptId ? (
          <ul className="bullet-list">
            {draft.lessonId ? <li>Abrir aula: <Link to={`/biblioteca/${draft.lessonId}`}>{getLessonMeta(draft.lessonId)?.title ?? draft.lessonId}</Link></li> : null}
            {draft.conceptId ? <li>Abrir conceito: <Link to={`/dicionario/${draft.conceptId}`}>{getEntry(draft.conceptId)?.term ?? draft.conceptId}</Link></li> : null}
          </ul>
        ) : null}

        <SaveIndicator state={n.saveState} onRetry={() => void n.retrySave()} what="A anotação" />
      </form>

      <section className="danger-zone" aria-label="Apagar anotação">
        {confirmDelete ? (
          <div className="form-actions">
            <span>Apagar esta anotação? Não é possível desfazer.</span>
            <Button variant="danger" onClick={async () => { if (await n.remove()) navigate('/caderno') }}>Sim, apagar</Button>
            <Button variant="secondary" onClick={() => setConfirmDelete(false)}>Cancelar</Button>
          </div>
        ) : (
          <Button variant="secondary" onClick={() => setConfirmDelete(true)}>Apagar anotação</Button>
        )}
      </section>
    </article>
  )
}
