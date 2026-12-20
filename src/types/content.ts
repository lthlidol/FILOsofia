/**
 * Tipos do conteúdo filosófico (biblioteca e dicionário).
 * Seguem os metadados pedidos na seção 11 da especificação.
 */

export type PeriodId = 'antiga' | 'medieval' | 'moderna' | 'contemporanea'
export type AreaId = 'etica' | 'politica' | 'metafisica' | 'epistemologia' | 'estetica' | 'religiao'
export type Level = 'introdutorio' | 'intermediario'

/**
 * Situação de uma referência:
 * - 'a-verificar': autor e obra são conhecidos, mas edição, tradução ou
 *   localização exata ainda não foram conferidas por uma pessoa.
 * - 'confirmada': conferida em uma edição específica (indicada em `detail`).
 */
export type VerificationStatus = 'a-verificar' | 'confirmada'

export interface Reference {
  author: string
  title: string
  /** Ano, capítulo, parágrafo, edição etc. */
  detail?: string
  kind: 'fonte-primaria' | 'comentario' | 'obra-de-referencia'
  status: VerificationStatus
}

/** Citação curta e identificada. Separada do texto autoral da aula. */
export interface Quote {
  text: string
  author: string
  source: string
  note?: string
}

export interface Philosopher {
  id: string
  name: string
  /** Datas aproximadas quando incertas (indicadas com "c."). */
  dates: string
  note: string
}

export interface ReviewInfo {
  /** 'rascunho-ia': escrito com auxílio de IA, sem revisão humana ainda. */
  status: 'rascunho-ia' | 'revisada'
  date: string
}

/** Dados leves de cada aula, sempre carregados (para listas e busca). */
export interface LessonMeta {
  id: string
  title: string
  summary: string
  period: PeriodId
  areas: AreaId[]
  level: Level
  philosophers: string[]
  concepts: string[]
  related: string[]
  review: ReviewInfo
}

export interface LessonSection {
  heading: string
  paragraphs: string[]
}

export interface LessonRelation {
  /** Aula relacionada, se existir na biblioteca. */
  lesson?: string
  title: string
  text: string
}

/** Corpo da aula, carregado só quando a aula é aberta. */
export interface LessonBody {
  intro: string[]
  deep: LessonSection[]
  context: string[]
  examples: string[]
  relations: LessonRelation[]
  quotes: Quote[]
  questions: string[]
  references: Reference[]
}

export interface DictionaryEntry {
  id: string
  term: string
  /** Grafia original ou transliteração, quando houver. */
  original?: string
  short: string
  long: string[]
  example: string
  related: string[]
  philosophers: string[]
  lessons: string[]
}

/** Foco do exercício (seção 3.1-C da especificação). */
export type ExerciseKind =
  | 'dilema-moral'
  | 'analise-comportamento'
  | 'confronto-correntes'
  | 'construcao-argumentativa'
  | 'interpretacao-cotidiana'
  | 'premissas-consequencias'

export interface ExercisePrompt {
  id: string
  label: string
  hint: string
  /** Número mínimo de palavras para o retorno estrutural considerar a parte desenvolvida. */
  minWords: number
}

export interface Perspective {
  title: string
  text: string
}

export interface Exercise {
  id: string
  title: string
  kind: ExerciseKind
  level: Level
  lessons: string[]
  concepts: string[]
  /** Situação apresentada ao estudante. Sempre fictícia e identificada como tal. */
  scenario: string[]
  prompts: ExercisePrompt[]
  /** Mostradas só depois que o estudante conclui a resposta. */
  perspectives: Perspective[]
  /** Confusões conceituais a evitar neste tema. */
  pitfalls: string[]
  review: ReviewInfo
}
