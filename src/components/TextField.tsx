import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'

interface BaseProps {
  label: string
  hint?: string
  error?: string
}

type InputProps = BaseProps & InputHTMLAttributes<HTMLInputElement> & { multiline?: false }
type AreaProps = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline: true }

/** Campo de texto com rótulo, dica e mensagem de erro ligados por acessibilidade. */
export function TextField(props: InputProps | AreaProps) {
  const id = useId()
  const hintId = `${id}-dica`
  const errorId = `${id}-erro`
  const { label, hint, error, multiline, ...rest } = props
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    className: 'field-input',
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
  }

  return (
    <div className="field">
      <label htmlFor={id} className="field-label">{label}</label>
      {hint ? <p id={hintId} className="field-hint">{hint}</p> : null}
      {multiline
        ? <textarea {...common} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
        : <input {...common} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />}
      {error ? <p id={errorId} className="field-error">{error}</p> : null}
    </div>
  )
}
