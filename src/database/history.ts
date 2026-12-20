import { withDB, type HistoryEntry } from './db'

/** Limite de registros: o histórico não cresce indefinidamente. */
export const MAX_HISTORY = 500

/** Lista o histórico, do mais recente para o mais antigo. */
export async function listHistory(limit = 50): Promise<HistoryEntry[]> {
  return withDB(async (db) => {
    const out: HistoryEntry[] = []
    let cursor = await db.transaction('history').store.index('at').openCursor(null, 'prev')
    while (cursor && out.length < limit) {
      out.push(cursor.value)
      cursor = await cursor.continue()
    }
    return out
  })
}

/** Remove os registros mais antigos além do limite. */
export async function pruneHistory(max = MAX_HISTORY): Promise<void> {
  await withDB(async (db) => {
    const tx = db.transaction('history', 'readwrite')
    const total = await tx.store.count()
    let excess = total - max
    let cursor = await tx.store.index('at').openCursor()
    while (cursor && excess > 0) {
      await cursor.delete()
      excess--
      cursor = await cursor.continue()
    }
    await tx.done
  })
}
