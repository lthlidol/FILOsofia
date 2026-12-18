import { DB_VERSION, STORES, withDB, type ExerciseAnswer, type HistoryEntry, type LessonProgress, type Note } from './db'

/**
 * Backup em arquivo JSON: tudo o que o app guarda neste aparelho.
 * Restaurar SUBSTITUI os dados atuais pelos do arquivo.
 */
export const BACKUP_APP = 'filosofia'
export const BACKUP_FORMAT = 1

export interface BackupData {
  answers: ExerciseAnswer[]
  notes: Note[]
  lessonProgress: LessonProgress[]
  history: HistoryEntry[]
}

export interface BackupFile {
  app: typeof BACKUP_APP
  format: number
  appVersion: string
  dbVersion: number
  exportedAt: string
  data: BackupData
}

export class BackupError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'BackupError'
  }
}

export async function exportBackup(appVersion: string, now = new Date()): Promise<BackupFile> {
  const data = await withDB(async (db) => {
    const tx = db.transaction(STORES, 'readonly')
    const [answers, notes, lessonProgress, history] = await Promise.all([
      tx.objectStore('answers').getAll(),
      tx.objectStore('notes').getAll(),
      tx.objectStore('lessonProgress').getAll(),
      tx.objectStore('history').getAll(),
    ])
    await tx.done
    return { answers, notes, lessonProgress, history }
  })
  return { app: BACKUP_APP, format: BACKUP_FORMAT, appVersion, dbVersion: DB_VERSION, exportedAt: now.toISOString(), data }
}

/** Nome do arquivo, ex.: filosofia-backup-2026-12-18.json */
export function backupFileName(now = new Date()): string {
  const d = now.toISOString().slice(0, 10)
  return `filosofia-backup-${d}.json`
}

export function countItems(data: BackupData) {
  return {
    answers: data.answers.length,
    notes: data.notes.length,
    lessonProgress: data.lessonProgress.length,
    history: data.history.length,
  }
}

// ---------- Validação ----------

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const isStr = (v: unknown): v is string => typeof v === 'string'
const isOptStr = (v: unknown) => v === undefined || isStr(v)
const isStrRecord = (v: unknown) => isObj(v) && Object.values(v).every(isStr)
const isStrArray = (v: unknown) => Array.isArray(v) && v.every(isStr)

function validAnswer(v: unknown): v is ExerciseAnswer {
  return (
    isObj(v) && isStr(v.exerciseId) && v.exerciseId !== '' && isStrRecord(v.fields) && isStrArray(v.selfCheck) &&
    (v.status === 'rascunho' || v.status === 'concluida') && isStr(v.updatedAt) && isOptStr(v.submittedAt) &&
    Array.isArray(v.revisions) && v.revisions.every((r) => isObj(r) && isStrRecord(r.fields) && isStr(r.submittedAt))
  )
}

function validNote(v: unknown): v is Note {
  return (
    isObj(v) && isStr(v.id) && v.id !== '' && isStr(v.title) && isStr(v.body) && isOptStr(v.lessonId) &&
    isOptStr(v.conceptId) && isStr(v.createdAt) && isStr(v.updatedAt)
  )
}

function validProgress(v: unknown): v is LessonProgress {
  return (
    isObj(v) && isStr(v.lessonId) && v.lessonId !== '' && isStr(v.firstOpenedAt) && isStr(v.lastOpenedAt) &&
    typeof v.openCount === 'number' && Number.isFinite(v.openCount) && isOptStr(v.completedAt)
  )
}

const HISTORY_TYPES = ['aula-iniciada', 'aula-concluida', 'exercicio-concluido', 'anotacao-criada']
function validHistory(v: unknown): v is HistoryEntry {
  return isObj(v) && HISTORY_TYPES.includes(v.type as string) && isStr(v.refId) && isStr(v.at) &&
    (v.id === undefined || typeof v.id === 'number')
}

function checkList<T>(list: unknown, name: string, valid: (v: unknown) => v is T): T[] {
  if (list === undefined) return []
  if (!Array.isArray(list)) throw new BackupError(`O arquivo está corrompido: "${name}" não é uma lista.`)
  const bad = list.findIndex((item) => !valid(item))
  if (bad >= 0) throw new BackupError(`O arquivo está corrompido: o item ${bad + 1} de "${name}" é inválido.`)
  return list
}

/** Lê e valida o texto de um arquivo de backup. Lança BackupError com mensagem compreensível. */
export function parseBackup(text: string): BackupFile {
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    throw new BackupError('O arquivo não é um JSON válido. Escolha um arquivo gerado por "Exportar backup".')
  }
  if (!isObj(raw) || raw.app !== BACKUP_APP) {
    throw new BackupError('Este arquivo não é um backup do app Filosofia.')
  }
  if (typeof raw.format !== 'number' || raw.format > BACKUP_FORMAT) {
    throw new BackupError('Este backup foi feito por uma versão mais nova do app. Atualize o app para restaurá-lo.')
  }
  if (!isObj(raw.data)) throw new BackupError('O arquivo está corrompido: faltam os dados.')
  const d = raw.data
  return {
    app: BACKUP_APP,
    format: raw.format,
    appVersion: isStr(raw.appVersion) ? raw.appVersion : '?',
    dbVersion: typeof raw.dbVersion === 'number' ? raw.dbVersion : 0,
    exportedAt: isStr(raw.exportedAt) ? raw.exportedAt : '',
    data: {
      answers: checkList(d.answers, 'answers', validAnswer),
      notes: checkList(d.notes, 'notes', validNote),
      lessonProgress: checkList(d.lessonProgress, 'lessonProgress', validProgress),
      history: checkList(d.history, 'history', validHistory),
    },
  }
}

/**
 * Substitui todos os dados locais pelos do backup, numa única transação:
 * se algo falhar no meio, nada é alterado.
 */
export async function restoreBackup(backup: BackupFile): Promise<void> {
  await withDB(async (db) => {
    const tx = db.transaction(STORES, 'readwrite')
    await Promise.all(STORES.map((s) => tx.objectStore(s).clear()))
    const { answers, notes, lessonProgress, history } = backup.data
    await Promise.all([
      ...answers.map((a) => tx.objectStore('answers').put(a)),
      ...notes.map((n) => tx.objectStore('notes').put(n)),
      ...lessonProgress.map((p) => tx.objectStore('lessonProgress').put(p)),
      // O id do histórico é gerado de novo para evitar conflitos.
      ...history.map(({ type, refId, at }) => tx.objectStore('history').add({ type, refId, at })),
    ])
    await tx.done
  })
}

/** Apaga todos os dados locais. */
export async function clearAllData(): Promise<void> {
  await withDB(async (db) => {
    const tx = db.transaction(STORES, 'readwrite')
    await Promise.all(STORES.map((s) => tx.objectStore(s).clear()))
    await tx.done
  })
}
