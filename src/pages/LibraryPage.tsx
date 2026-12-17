import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'

/** Áreas previstas na especificação (seção 3.1-B). Ainda sem aulas. */
const PERIODS = ['Filosofia antiga', 'Filosofia medieval', 'Filosofia moderna', 'Filosofia contemporânea']
const AREAS = ['Ética', 'Filosofia política', 'Metafísica', 'Epistemologia', 'Estética', 'Filosofia da religião']

export function LibraryPage() {
  return (
    <>
      <PageHeader title="Biblioteca" subtitle="Conteúdo organizado por períodos e por áreas." />
      <PlannedNotice stage="Etapa 3">
        <p>
          As aulas ainda não foram escritas. A primeira biblioteca será pequena e revisada,
          com referências verificáveis. Estas são as divisões previstas:
        </p>
      </PlannedNotice>
      <section className="card" aria-labelledby="periodos">
        <h2 id="periodos" className="card-title">Períodos</h2>
        <ul className="tag-list">
          {PERIODS.map((p) => <li key={p} className="tag">{p}</li>)}
        </ul>
        <h2 className="card-title spaced">Áreas</h2>
        <ul className="tag-list">
          {AREAS.map((a) => <li key={a} className="tag">{a}</li>)}
        </ul>
      </section>
    </>
  )
}
