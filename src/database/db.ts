import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

/**
 * Banco de dados local (IndexedDB), guardado só neste aparelho/navegador.
 * Biblioteca `idb` (~1 kB): apenas deixa a API do IndexedDB mais simples.
 *
 * Ao mudar a estrutura, aumente DB_VERSION e acrescente a migração em `upgrade`.
 */
export const DB_NAME = 'filosofia'
export const DB_VERSION = 1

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

interface FilosofiaDB extends DBSchema {
  answers: {
    key: string
    value: ExerciseAnswer
  }
}

let dbPromise: Promise<IDBPDatabase<FilosofiaDB>> | null = null

export function getDB(): Promise<IDBPDatabase<FilosofiaDB>> {
  if (!dbPromise) {
    if (typeof indexedDB === 'undefined') {
      return Promise.reject(new StorageError('Este navegador não oferece armazenamento local (IndexedDB).'))
    }
    dbPromise = openDB<FilosofiaDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('answers')) {
          db.createObjectStore('answers', { keyPath: 'exerciseId' })
        }
      },
    }).catch((e) => {
      dbPromise = null
      throw toStorageError(e)
    })
  }
  return dbPromise
}

/** Fecha a conexão (usado nos testes para recomeçar do zero). */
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
