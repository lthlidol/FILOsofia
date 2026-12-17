interface FilterChipsProps<T extends string> {
  label: string
  options: { id: T; label: string; count: number }[]
  selected: T | null
  onChange: (value: T | null) => void
}

/** Grupo de filtros: clicar seleciona; clicar de novo remove o filtro. */
export function FilterChips<T extends string>({ label, options, selected, onChange }: FilterChipsProps<T>) {
  return (
    <fieldset className="chips">
      <legend className="chips-legend">{label}</legend>
      <div className="chips-row">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className="chip"
            aria-pressed={selected === o.id}
            onClick={() => onChange(selected === o.id ? null : o.id)}
          >
            {o.label} <span className="chip-count">{o.count}</span>
          </button>
        ))}
      </div>
    </fieldset>
  )
}
