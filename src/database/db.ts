import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

/**
 * Banco de dados local (IndexedDB), guardado só neste aparelho/navegador.
 * Biblioteca `idb` (~1 kB): apenas deixa a API do IndexedDB mais simples.
 *
 * Ao mudar a estrutura, aumente DB_VERSION e acrescente a migração em `upgrade`,
 * sem apagar dados existentes.
 */
export const DB_NAME = 'filosofia'
export const DB_VERSION = 2

export type AnswerStatus = 'rascunho' | 'concluida'

export interface AnswerRevision {
  fields: Record<string, string>
  submittedAt: string
}

export interface ExerciseAnswer {
  exerciseId: string
  fields: Record<string, string>
  /** Itens da autoavaliação marcados pelo estudante. */
  selfCheck: string[]
  status: AnswerStatus
  updatedAt: string
  submittedAt?: string
  /** Versões anteriormente concluídas (mais recente primeiro, até 10). */
  revisions: AnswerRevision[]
}

export interface Note {
  id: string
  title: string
  body: string
  /** Aula associada (opcional). */
  lessonId?: string
  /** Conceito do dicionário associado (opcional). */
  conceptId?: string
  createdAt: string
  updatedAt: string
}

export interface LessonProgress {
  lessonId: string
  firstOpenedAt: string
  lastOpenedAt: string
  openCount: number
  completedAt?: string
}

export type HistoryType = 'aula-iniciada' | 'aula-concluida' | 'exercicio-concluido' | 'anotacao-criada'

export interface HistoryEntry {
  id?: number
  type: HistoryType
  /** Id da aula, do exercício ou da anotação. */
  refId: string
  at: string
}

interface FilosofiaDB extends DBSchema {
  answers: { key: string; value: ExerciseAnswer }
  notes: { key: string; value: Note; indexes: { updatedAt: string } }
  lessonProgress: { key: string; value: LessonProgress }
  history: { key: number; value: HistoryEntry; indexes: { at: string } }
}

export type StoreName = 'answers' | 'notes' | 'lessonProgress' | 'history'
export const STORES: StoreName[] = ['answers', 'notes', 'lessonProgress', 'history']

let dbPromise: Promise<IDBPDatabase<FilosofiaDB>> | null = null

export function getDB(): Promise<IDBPDatabase<FilosofiaDB>> {
  if (!dbPromise) {
    if (typeof indexedDB === 'undefined') {
      return Promise.reject(new StorageError('Este navegador não oferece armazenamento local (IndexedDB).'))
    }
    dbPromise = openDB<FilosofiaDB>(DB_NAME, DB_VERSION, {
      upgrade(db, oldVersion) {
        // Versão 1 (Etapa 4): respostas dos exercícios.
        if (oldVersion < 1) {
          db.createObjectStore('answers', { keyPath: 'exerciseId' })
        }
        // Versão 2 (Etapa 5): caderno, progresso das aulas e histórico.
        if (oldVersion < 2) {
          const notes = db.createObjectStore('notes', { keyPath: 'id' })
          notes.createIndex('updatedAt', 'updatedAt')
          db.createObjectStore('lessonProgress', { keyPath: 'lessonId' })
          const history = db.createObjectStore('history', { keyPath: 'id', autoIncrement: true })
          history.createIndex('at', 'at')
        }
      },
      blocked() {
        // Outra aba com a versão antiga aberta impede a atualização.
        console.warn('Atualização do banco local aguardando o fechamento de outras abas do app.')
      },
    }).catch((e) => {
      dbPromise = null
      throw toStorageError(e)
    })
  }
  return dbPromise
}

/** Fecha a conexão (usado nos testes e antes de importar backup). */
export async function closeDB(): Promise<void> {
  if (dbPromise) {
    const db = await dbPromise.catch(() => null)
    db?.close()
    dbPromise = null
  }
}

/** Erro de armazenamento com mensagem compreensível para o usuário. */
export class StorageError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options)
    this.name = 'StorageError'
  }
}

export function toStorageError(e: unknown): StorageError {
  if (e instanceof StorageError) return e
  const name = e instanceof DOMException ? e.name : ''
  if (name === 'QuotaExceededError') {
    return new StorageError('Não há espaço suficiente no aparelho para salvar.', { cause: e })
  }
  if (name === 'InvalidStateError' || name === 'SecurityError') {
    return new StorageError('O armazenamento local está bloqueado (por exemplo, em modo privado do navegador).', { cause: e })
  }
  return new StorageError('Não foi possível acessar o armazenamento local.', { cause: e })
}

/** Executa uma operação no banco convertendo erros em mensagens compreensíveis. */
export async function withDB<T>(fn: (db: IDBPDatabase<FilosofiaDB>) => Promise<T>): Promise<T> {
  try {
    return await fn(await getDB())
  } catch (e) {
    throw toStorageError(e)
  }
}

/** Gera um identificador único (crypto.randomUUID quando disponível). */
export function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}
