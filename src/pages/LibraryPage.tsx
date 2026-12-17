import { useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { FilterChips } from '../components/FilterChips'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { StatusMessage } from '../components/StatusMessage'
import { TextField } from '../components/TextField'
import { LESSONS } from '../data/library/catalog'
import { getPhilosopher } from '../data/philosophers'
import { AREAS, LEVEL_LABEL, PERIODS, areaLabel, periodLabel } from '../data/taxonomy'
import type { AreaId, LessonMeta, PeriodId } from '../types/content'
import { matches } from '../utils/search'

function searchableText(l: LessonMeta): string[] {
  return [
    l.title,
    l.summary,
    periodLabel(l.period),
    ...l.areas.map(areaLabel),
    ...l.concepts,
    ...l.philosophers.map((id) => getPhilosopher(id)?.name ?? ''),
  ]
}

export function LibraryPage() {
  const [query, setQuery] = useState('')
  const [period, setPeriod] = useState<PeriodId | null>(null)
  const [area, setArea] = useState<AreaId | null>(null)

  const results = useMemo(
    () =>
      LESSONS.filter(
        (l) =>
          (!period || l.period === period) &&
          (!area || l.areas.includes(area)) &&
          matches(query, searchableText(l)),
      ),
    [query, period, area],
  )

  const filtered = query !== '' || period !== null || area !== null
  const clear = () => {
    setQuery('')
    setPeriod(null)
    setArea(null)
  }

  return (
    <>
      <PageHeader
        title="Biblioteca"
        subtitle={`${LESSONS.length} aulas iniciais, em rascunho e aguardando revisão humana.`}
      />

      <div role="search" className="library-tools" aria-label="Buscar e filtrar aulas">
        <TextField
          label="Buscar aula"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          hint="Título, assunto, conceito ou filósofo. Acentos são opcionais."
          autoComplete="off"
        />
        <FilterChips
          label="Período"
          options={PERIODS.map((p) => ({ ...p, count: LESSONS.filter((l) => l.period === p.id).length }))}
          selected={period}
          onChange={setPeriod}
        />
        <FilterChips
          label="Área"
          options={AREAS.map((a) => ({ ...a, count: LESSONS.filter((l) => l.areas.includes(a.id)).length }))}
          selected={area}
          onChange={setArea}
        />
      </div>

      <p className="muted result-count" role="status">
        {results.length === 1 ? '1 aula encontrada' : `${results.length} aulas encontradas`}
      </p>

      {results.length === 0 ? (
        <StatusMessage
          kind="empty"
          title="Nenhuma aula encontrada"
          actions={filtered ? <Button variant="secondary" onClick={clear}>Limpar busca e filtros</Button> : null}
        >
          <p>
            Ainda não há aulas para essa combinação. A biblioteca começa pequena de propósito:
            poucas aulas bem revisadas valem mais que muitas superficiais.
          </p>
        </StatusMessage>
      ) : (
        <ul className="grid">
          {results.map((l) => (
            <li key={l.id}>
              <Link to={`/biblioteca/${l.id}`} className="card card-link">
                <h2 className="card-title">{l.title}</h2>
                <p className="muted">{l.summary}</p>
                <p className="card-meta">
                  {periodLabel(l.period)} · {l.areas.map(areaLabel).join(', ')} · {LEVEL_LABEL[l.level]}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
