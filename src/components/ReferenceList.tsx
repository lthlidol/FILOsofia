import type { Reference } from '../types/content'

const KIND_LABEL: Record<Reference['kind'], string> = {
  'fonte-primaria': 'Fonte primária',
  comentario: 'Comentário',
  'obra-de-referencia': 'Obra de referência',
}

export function ReferenceList({ references }: { references: Reference[] }) {
  return (
    <ul className="reference-list">
      {references.map((r) => (
        <li key={`${r.author}-${r.title}`}>
          <span className="ref-author">{r.author}.</span> <cite>{r.title}</cite>
          {r.detail ? <span className="muted">. {r.detail}</span> : null}
          <span className="ref-tags">
            <span className="tag tag-small">{KIND_LABEL[r.kind]}</span>
            {r.status === 'a-verificar' ? (
              <span className="tag tag-small tag-warn">a conferir</span>
            ) : (
              <span className="tag tag-small">conferida</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  )
}
