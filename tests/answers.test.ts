import { describe, expect, it } from 'vitest'
import { deleteAnswer, getAnswer, listAnswers, saveDraft, submitAnswer } from '../src/database/answers'
import { StorageError, toStorageError } from '../src/database/db'

describe('respostas no banco local', () => {
  it('salva rascunho e lê de volta', async () => {
    await saveDraft('ex1', { tese: 'minha tese' }, [], new Date('2026-12-17T10:00:00Z'))
    const a = await getAnswer('ex1')
    expect(a).toMatchObject({ exerciseId: 'ex1', status: 'rascunho', fields: { tese: 'minha tese' }, updatedAt: '2026-12-17T10:00:00.000Z' })
  })

  it('concluir marca como concluída e guarda a versão', async () => {
    await saveDraft('ex1', { tese: 'v1' }, [])
    const a = await submitAnswer('ex1', { tese: 'v1' }, ['tese'], new Date('2026-12-17T11:00:00Z'))
    expect(a.status).toBe('concluida')
    expect(a.submittedAt).toBe('2026-12-17T11:00:00.000Z')
    expect(a.revisions).toEqual([{ fields: { tese: 'v1' }, submittedAt: '2026-12-17T11:00:00.000Z' }])
  })

  it('editar depois de concluir mantém o status e o histórico', async () => {
    await submitAnswer('ex1', { tese: 'v1' }, [])
    const a = await saveDraft('ex1', { tese: 'v1 editada' }, [])
    expect(a.status).toBe('concluida')
    expect(a.fields.tese).toBe('v1 editada')
    expect(a.revisions).toHaveLength(1)
  })

  it('guarda no máximo 10 versões, mais recente primeiro', async () => {
    for (let i = 1; i <= 12; i++) {
      await submitAnswer('ex1', { tese: `v${i}` }, [], new Date(Date.UTC(2026, 0, i)))
    }
    const a = (await getAnswer('ex1'))!
    expect(a.revisions).toHaveLength(10)
    expect(a.revisions[0].fields.tese).toBe('v12')
    expect(a.revisions[9].fields.tese).toBe('v3')
  })

  it('lista e apaga respostas', async () => {
    await saveDraft('a', { x: '1' }, [])
    await saveDraft('b', { x: '2' }, [])
    expect((await listAnswers()).map((a) => a.exerciseId).sort()).toEqual(['a', 'b'])
    await deleteAnswer('a')
    expect(await getAnswer('a')).toBeUndefined()
    expect(await listAnswers()).toHaveLength(1)
  })

  it('os dados continuam lá depois de fechar e reabrir o banco', async () => {
    const { closeDB } = await import('../src/database/db')
    await saveDraft('persiste', { tese: 'ainda aqui' }, [])
    await closeDB()
    expect((await getAnswer('persiste'))?.fields.tese).toBe('ainda aqui')
  })

  it('traduz erros do navegador em mensagens compreensíveis', () => {
    expect(toStorageError(new DOMException('x', 'QuotaExceededError')).message).toMatch(/espaço/)
    expect(toStorageError(new DOMException('x', 'InvalidStateError')).message).toMatch(/bloqueado/)
    expect(toStorageError(new Error('?'))).toBeInstanceOf(StorageError)
  })
})
