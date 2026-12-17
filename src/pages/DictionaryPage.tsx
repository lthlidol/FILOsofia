import { useMemo, useState } from 'react'
import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { StatusMessage } from '../components/StatusMessage'
import { TextField } from '../components/TextField'
import { DICTIONARY } from '../data/dictionary'
import { matches } from '../utils/search'

export function DictionaryPage() {
  const [query, setQuery] = useState('')
  const results = useMemo(
    () => DICTIONARY.filter((e) => matches(query, [e.term, e.original ?? '', e.short])),
    [query],
  )

  return (
    <>
      <PageHeader
        title="Dicionário"
        subtitle={`${DICTIONARY.length} termos, com definição, exemplo e conceitos relacionados.`}
      />
      <div role="search" aria-label="Busca no dicionário">
        <TextField
          label="Buscar termo"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          hint="Busca no termo e na definição breve. Acentos são opcionais."
          autoComplete="off"
        />
      </div>
      <p className="muted result-count" role="status">
        {results.length === 1 ? '1 termo encontrado' : `${results.length} termos encontrados`}
      </p>
      {results.length === 0 ? (
        <StatusMessage
          kind="empty"
          title="Nenhum termo encontrado"
          actions={<Button variant="secondary" onClick={() => setQuery('')}>Limpar busca</Button>}
        >
          <p>O dicionário ainda é pequeno. Tente outra palavra ou consulte a lista completa.</p>
        </StatusMessage>
      ) : (
        <ul className="dict-list">
          {results.map((e) => (
            <li key={e.id}>
              <Link to={`/dicionario/${e.id}`} className="dict-item">
                <span className="dict-term">{e.term}</span>
                <span className="muted">{e.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
