import { useEffect, useState } from 'react'
import { loadStudySummary, type StudySummary } from './summary'

export type SummaryState = { kind: 'loading' } | { kind: 'ready'; data: StudySummary } | { kind: 'error'; message: string }

export function useStudySummary(historyLimit?: number) {
  const [state, setState] = useState<SummaryState>({ kind: 'loading' })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    let active = true
    loadStudySummary(historyLimit)
      .then((data) => active && setState({ kind: 'ready', data }))
      .catch((e: Error) => active && setState({ kind: 'error', message: e.message }))
    return () => {
      active = false
    }
  }, [attempt, historyLimit])
  const retry = () => {
    setState({ kind: 'loading' })
    setAttempt((n) => n + 1)
  }
  return { state, retry }
}
