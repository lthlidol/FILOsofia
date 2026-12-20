import { StorageError, newId, withDB, type Note } from './db'
import { pruneHistory } from './history'

/** Lista as anotações, da editada mais recentemente para a mais antiga. */
export function listNotes(): Promise<Note[]> {
  return withDB(async (db) => (await db.getAllFromIndex('notes', 'updatedAt')).reverse())
}

export function getNote(id: string): Promise<Note | undefined> {
  return withDB((db) => db.get('notes', id))
}

export async function createNote(
  init: Partial<Pick<Note, 'title' | 'body' | 'lessonId' | 'conceptId'>> = {},
  now = new Date(),
): Promise<Note> {
  const iso = now.toISOString()
  const note: Note = { id: newId(), title: '', body: '', ...init, createdAt: iso, updatedAt: iso }
  await withDB(async (db) => {
    const tx = db.transaction(['notes', 'history'], 'readwrite')
    await tx.objectStore('notes').add(note)
    await tx.objectStore('history').add({ type: 'anotacao-criada', refId: note.id, at: iso })
    await tx.done
  })
  await pruneHistory()
  return note
}

export function updateNote(
  id: string,
  changes: Partial<Pick<Note, 'title' | 'body' | 'lessonId' | 'conceptId'>>,
  now = new Date(),
): Promise<Note> {
  return withDB(async (db) => {
    const tx = db.transaction('notes', 'readwrite')
    const current = await tx.store.get(id)
    if (!current) throw new StorageError('A anotação não existe mais (talvez tenha sido apagada).')
    const next: Note = { ...current, ...changes, updatedAt: now.toISOString() }
    // Campos opcionais vazios são removidos em vez de guardados como "".
    if (!next.lessonId) delete next.lessonId
    if (!next.conceptId) delete next.conceptId
    await tx.store.put(next)
    await tx.done
    return next
  })
}

export function deleteNote(id: string): Promise<void> {
  return withDB((db) => db.delete('notes', id))
}
