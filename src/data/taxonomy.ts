import type { AreaId, Level, PeriodId } from '../types/content'

export const PERIODS: { id: PeriodId; label: string }[] = [
  { id: 'antiga', label: 'Filosofia antiga' },
  { id: 'medieval', label: 'Filosofia medieval' },
  { id: 'moderna', label: 'Filosofia moderna' },
  { id: 'contemporanea', label: 'Filosofia contemporânea' },
]

export const AREAS: { id: AreaId; label: string }[] = [
  { id: 'etica', label: 'Ética' },
  { id: 'politica', label: 'Filosofia política' },
  { id: 'metafisica', label: 'Metafísica' },
  { id: 'epistemologia', label: 'Epistemologia' },
  { id: 'estetica', label: 'Estética' },
  { id: 'religiao', label: 'Filosofia da religião' },
]

export const LEVEL_LABEL: Record<Level, string> = {
  introdutorio: 'Introdutório',
  intermediario: 'Intermediário',
}

export const periodLabel = (id: PeriodId) => PERIODS.find((p) => p.id === id)!.label
export const areaLabel = (id: AreaId) => AREAS.find((a) => a.id === id)!.label
