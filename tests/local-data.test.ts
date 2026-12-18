import { openDB } from 'idb'
import { getLessonMeta } from '../src/data/library/catalog'
import { describe, expect, it } from 'vitest'
import { getAnswer, submitAnswer, saveDraft } from '../src/database/answers'
import { BackupError, backupFileName, clearAllData, exportBackup, parseBackup, restoreBackup } from '../src/database/backup'
import { DB_NAME, closeDB, getDB } from '../src/database/db'
import { listHistory, pruneHistory } from '../src/database/history'
import { createNote, deleteNote, getNote, listNotes, updateNote } from '../src/database/notes'
import { getLessonProgress, listLessonProgress, recordLessonOpened, setLessonCompleted } from '../src/database/progress'
import { describeHistory, loadStudySummary } from '../src/features/progress/summary'
import { noteLabel } from '../src/features/notebook/noteLabel'

const t = (min: number) => new Date(Date.UTC(2026, 11, 18, 12, min))

describe('migração do banco', () => {
  it('versão 1 → 2 mantém as respostas já salvas', async () => {
    // Simula um aparelho com o banco da Etapa 4 (versão 1).
    const old = await openDB(DB_NAME, 1, {
      upgrade(db) {
        db.createObjectStore('answers', { keyPath: 'exerciseId' })
      },
    })
    await old.put('answers', { exerciseId: 'x', fields: { a: 'texto antigo' }, selfCheck: [], status: 'rascunho', updatedAt: 'u', revisions: [] })
    old.close()

    const db = await getDB()
    expect(db.version).toBe(2)
    expect([...db.objectStoreNames].sort()).toEqual(['answers', 'history', 'lessonProgress', 'notes'])
    expect((await getAnswer('x'))?.fields.a).toBe('texto antigo')
  })
})

describe('caderno', () => {
  it('cria, edita, lista (mais recente primeiro) e apaga', async () => {
    const a = await createNote({ title: 'Primeira' }, t(0))
    const b = await createNote({ body: 'Segunda nota', lessonId: 'estoicismo' }, t(1))
    expect((await listNotes()).map((n) => n.id)).toEqual([b.id, a.id])

    await updateNote(a.id, { body: 'editada' }, t(2))
    expect((await listNotes())[0].id).toBe(a.id)
    expect((await getNote(a.id))?.body).toBe('editada')

    // Desligar a aula remove o campo em vez de guardar "".
    await updateNote(b.id, { lessonId: undefined }, t(3))
    expect(await getNote(b.id)).not.toHaveProperty('lessonId')

    await deleteNote(a.id)
    expect(await getNote(a.id)).toBeUndefined()
  })

  it('editar anotação apagada gera erro compreensível', async () => {
    await expect(updateNote('nao-existe', { title: 'x' })).rejects.toThrow(/não existe mais/)
  })

  it('título exibido usa o texto quando não há título', () => {
    expect(noteLabel({ title: '  ', body: '' })).toBe('Sem título')
    expect(noteLabel({ title: '', body: 'Linha um\nLinha dois' })).toBe('Linha um')
    expect(noteLabel({ title: 'T', body: 'x' })).toBe('T')
    expect(noteLabel({ title: '', body: 'a'.repeat(100) })).toHaveLength(58)
  })
})

describe('progresso e histórico', () => {
  it('registra início só uma vez e conta acessos', async () => {
    await recordLessonOpened('niilismo', t(0))
    const p = await recordLessonOpened('niilismo', t(5))
    expect(p.openCount).toBe(2)
    expect(p.firstOpenedAt).toBe(t(0).toISOString())
    expect(p.lastOpenedAt).toBe(t(5).toISOString())
    const h = await listHistory()
    expect(h.filter((x) => x.type === 'aula-iniciada')).toHaveLength(1)
  })

  it('marca e desmarca conclusão', async () => {
    await setLessonCompleted('estoicismo', true, t(1))
    expect((await getLessonProgress('estoicismo'))?.completedAt).toBe(t(1).toISOString())
    await setLessonCompleted('estoicismo', false, t(2))
    expect(await getLessonProgress('estoicismo')).not.toHaveProperty('completedAt')
  })

  it('histórico vem do mais recente ao mais antigo e tem limite', async () => {
    await recordLessonOpened('niilismo', t(0))
    await submitAnswer('sou-assim-mesmo', { a: 'x' }, [], t(3))
    await createNote({}, t(2))
    expect((await listHistory()).map((h) => h.type)).toEqual(['exercicio-concluido', 'anotacao-criada', 'aula-iniciada'])
    await pruneHistory(1)
    expect((await listHistory()).map((h) => h.type)).toEqual(['exercicio-concluido'])
  })

  it('resumo aponta a última aula e o último rascunho com texto', async () => {
    await recordLessonOpened('niilismo', t(0))
    await recordLessonOpened('estoicismo', t(1))
    await recordLessonOpened('aula-removida', t(9)) // não existe mais no catálogo
    await saveDraft('sou-assim-mesmo', { a: 'algo' }, [], t(2))
    await saveDraft('verba-da-saude', { a: '   ' }, [], t(3)) // vazio: ignorado
    const s = await loadStudySummary()
    expect(s.lastLesson?.lessonId).toBe('estoicismo')
    expect(s.lastDraft?.exerciseId).toBe('sou-assim-mesmo')
    expect(s.lessons).toHaveLength(2)
  })

  it('descreve registros do histórico em português', () => {
    expect(describeHistory({ type: 'aula-concluida', refId: 'niilismo', at: '' })).toEqual({ text: `Concluiu a aula "${getLessonMeta('niilismo')!.title}"`, to: '/biblioteca/niilismo' })
    expect(describeHistory({ type: 'aula-iniciada', refId: 'sumiu', at: '' }).to).toBeUndefined()
  })
})

describe('backup', () => {
  it('exporta e restaura tudo (ida e volta)', async () => {
    await createNote({ title: 'Nota', body: 'corpo' }, t(0))
    await setLessonCompleted('niilismo', true, t(1))
    await submitAnswer('sou-assim-mesmo', { a: 'resposta' }, ['tese'], t(2))
    const backup = await exportBackup('0.5.0', t(3))
    const text = JSON.stringify(backup)

    await clearAllData()
    expect(await listNotes()).toEqual([])
    expect(await listLessonProgress()).toEqual([])

    await restoreBackup(parseBackup(text))
    expect((await listNotes())[0].title).toBe('Nota')
    expect((await getLessonProgress('niilismo'))?.completedAt).toBeDefined()
    expect((await getAnswer('sou-assim-mesmo'))?.selfCheck).toEqual(['tese'])
    expect(await listHistory()).toHaveLength(backup.data.history.length)
  })

  it('restaurar substitui (não mistura) os dados atuais', async () => {
    const backup = await exportBackup('0.5.0')
    await createNote({ title: 'depois do backup' })
    await restoreBackup(backup)
    expect(await listNotes()).toEqual([])
  })

  it('nome do arquivo tem a data', () => {
    expect(backupFileName(t(0))).toBe('filosofia-backup-2026-12-18.json')
  })

  it.each([
    ['não é JSON', '{oops', /não é um JSON válido/],
    ['outro app', JSON.stringify({ app: 'outro', data: {} }), /não é um backup do app/],
    ['versão futura', JSON.stringify({ app: 'filosofia', format: 99, data: {} }), /versão mais nova/],
    ['sem dados', JSON.stringify({ app: 'filosofia', format: 1 }), /faltam os dados/],
    ['lista inválida', JSON.stringify({ app: 'filosofia', format: 1, data: { notes: 'x' } }), /"notes" não é uma lista/],
    ['item inválido', JSON.stringify({ app: 'filosofia', format: 1, data: { notes: [{ id: 1 }] } }), /item 1 de "notes"/],
  ])('rejeita arquivo inválido: %s', (_, text, msg) => {
    expect(() => parseBackup(text)).toThrow(BackupError)
    expect(() => parseBackup(text)).toThrow(msg)
  })

  it('aceita backup com listas ausentes', () => {
    const b = parseBackup(JSON.stringify({ app: 'filosofia', format: 1, data: {} }))
    expect(b.data.notes).toEqual([])
  })

  it('banco fechado e reaberto continua com os dados', async () => {
    await createNote({ title: 'persistente' })
    await closeDB()
    expect((await listNotes())[0].title).toBe('persistente')
  })
})
