import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { exportBackup } from '../src/database/backup'
import { createNote, getNote, listNotes } from '../src/database/notes'
import { getLessonProgress, recordLessonOpened } from '../src/database/progress'
import { saveDraft } from '../src/database/answers'
import { getLessonMeta } from '../src/data/library/catalog'

function goTo(path: string) {
  act(() => {
    window.location.hash = path
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
}

async function noAxeViolations(container: HTMLElement) {
  const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
  expect(result.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([])
}

describe('caderno', () => {
  it('estado vazio explica como começar', async () => {
    render(<App />)
    goTo('/caderno')
    expect(await screen.findByText('Nenhuma anotação ainda')).toBeInTheDocument()
  })

  it('cria, escreve (salvo automaticamente), busca e apaga', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)
    goTo('/caderno')
    await screen.findByText('Nenhuma anotação ainda')
    await user.click(screen.getByRole('button', { name: 'Nova anotação' }))

    const title = await screen.findByLabelText('Título')
    expect(window.location.hash).toMatch(/^#\/caderno\/[\w-]+$/)
    fireEvent.change(title, { target: { value: 'Epicuro e o prazer' } })
    fireEvent.change(screen.getByLabelText('Anotação'), { target: { value: 'Prazer como ausência de dor.' } })
    expect(await screen.findByText(/Salvo neste aparelho em/, {}, { timeout: 3000 })).toBeInTheDocument()
    await user.selectOptions(screen.getByLabelText('Aula relacionada (opcional)'), 'hedonismo-epicuro')
    expect(await screen.findByRole('link', { name: getLessonMeta('hedonismo-epicuro')!.title })).toBeInTheDocument()
    await waitFor(async () => expect((await listNotes())[0]?.lessonId).toBe('hedonismo-epicuro'), { timeout: 3000 })
    await noAxeViolations(container)

    goTo('/caderno')
    const link = await screen.findByRole('link', { name: /Epicuro e o prazer/ })
    await user.type(screen.getByLabelText('Buscar nas anotações'), 'kwxyz')
    expect(screen.queryByRole('link', { name: /Epicuro e o prazer/ })).not.toBeInTheDocument()
    await user.clear(screen.getByLabelText('Buscar nas anotações'))
    await user.type(screen.getByLabelText('Buscar nas anotações'), 'ausencia')
    expect(screen.getByRole('link', { name: /Epicuro e o prazer/ })).toBeInTheDocument()
    await noAxeViolations(container)

    const id = link.getAttribute('href')!.split('/').pop()!
    await user.click(screen.getByRole('link', { name: /Epicuro e o prazer/ }))
    await user.click(await screen.findByRole('button', { name: 'Apagar anotação' }))
    await user.click(screen.getByRole('button', { name: 'Sim, apagar' }))
    await screen.findByText('Nenhuma anotação ainda')
    expect(await getNote(id)).toBeUndefined()
  })

  it('anotação inexistente mostra aviso', async () => {
    render(<App />)
    goTo('/caderno/nao-existe')
    expect(await screen.findByRole('heading', { level: 1, name: 'Anotação não encontrada' })).toBeInTheDocument()
  })

  it('o texto digitado é salvo ao sair da página antes do tempo do salvamento automático', async () => {
    const note = await createNote()
    render(<App />)
    goTo(`/caderno/${note.id}`)
    fireEvent.change(await screen.findByLabelText('Anotação'), { target: { value: 'saí rápido' } })
    goTo('/caderno')
    await waitFor(async () => expect((await getNote(note.id))?.body).toBe('saí rápido'))
  })

  it('"Anotar sobre este conceito" cria nota ligada ao termo', async () => {
    const user = userEvent.setup()
    render(<App />)
    goTo('/dicionario/hedonismo')
    await user.click(screen.getByRole('button', { name: 'Anotar sobre este conceito' }))
    await screen.findByLabelText('Título')
    expect((await listNotes())[0].conceptId).toBe('hedonismo')
    expect(screen.getByLabelText('Conceito relacionado (opcional)')).toHaveValue('hedonismo')
  })
})

describe('progresso nas aulas', () => {
  it('abrir a aula registra o acesso; marcar como concluída aparece no Progresso', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)
    goTo('/biblioteca/estoicismo')
    const btn = await screen.findByRole('button', { name: 'Marcar como concluída' })
    await waitFor(async () => expect((await getLessonProgress('estoicismo'))?.openCount).toBe(1))
    await user.click(btn)
    expect(await screen.findByRole('button', { name: 'Desmarcar conclusão' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText(/Você marcou esta aula como concluída em/)).toBeInTheDocument()

    goTo('/progresso')
    const resumo = await screen.findByRole('heading', { name: 'Resumo' })
    const stats = resumo.parentElement!
    expect(within(stats).getByText('Aulas concluídas').nextSibling).toHaveTextContent('1 de 6')
    expect(screen.getByRole('link', { name: `Concluiu a aula "${getLessonMeta('estoicismo')!.title}"` })).toBeInTheDocument()
    await noAxeViolations(container)
  })

  it('"Anotar sobre esta aula" cria nota ligada à aula', async () => {
    const user = userEvent.setup()
    render(<App />)
    goTo('/biblioteca/niilismo')
    await user.click(await screen.findByRole('button', { name: 'Anotar sobre esta aula' }))
    await screen.findByLabelText('Título')
    expect((await listNotes())[0].lessonId).toBe('niilismo')
  })
})

describe('Início: continuar de onde parou', () => {
  it('sem histórico, sugere a Biblioteca', async () => {
    render(<App />)
    expect(await screen.findByText(/Você ainda não abriu nenhuma aula/)).toBeInTheDocument()
  })

  it('mostra a última aula e o rascunho em andamento', async () => {
    await recordLessonOpened('niilismo')
    await saveDraft('sou-assim-mesmo', { interpretacao: 'começo' }, [])
    const { container } = render(<App />)
    const card = (await screen.findByRole('heading', { name: 'Continuar de onde parou' })).parentElement!
    expect(await within(card).findByRole('link', { name: getLessonMeta('niilismo')!.title })).toHaveAttribute('href', '#/biblioteca/niilismo')
    expect(within(card).getByRole('link', { name: '"Eu sou assim mesmo"' })).toBeInTheDocument()
    await screen.findByText(/Para pensar com mais base/)
    await noAxeViolations(container)
  })
})

describe('backup nas Configurações', () => {
  function fileFrom(text: string) {
    return new File([text], 'backup.json', { type: 'application/json' })
  }

  it('importa: mostra resumo, pede confirmação e substitui os dados', async () => {
    await createNote({ title: 'do backup' })
    const backup = JSON.stringify(await exportBackup('0.5.0'))
    await createNote({ title: 'atual' })

    const user = userEvent.setup()
    const { container } = render(<App />)
    goTo('/configuracoes')
    await user.upload(screen.getByLabelText('Restaurar a partir de um arquivo'), fileFrom(backup))
    expect(await screen.findByText('Confirmar restauração')).toBeInTheDocument()
    expect(screen.getByText(/1 anotação\(ões\)/)).toBeInTheDocument()
    await noAxeViolations(container)
    await user.click(screen.getByRole('button', { name: 'Substituir meus dados' }))
    expect(await screen.findByText('Backup restaurado')).toBeInTheDocument()
    expect((await listNotes()).map((n) => n.title)).toEqual(['do backup'])
  })

  it('cancelar a importação não altera nada', async () => {
    await createNote({ title: 'atual' })
    const user = userEvent.setup()
    render(<App />)
    goTo('/configuracoes')
    await user.upload(screen.getByLabelText('Restaurar a partir de um arquivo'), fileFrom(JSON.stringify({ app: 'filosofia', format: 1, data: {} })))
    await user.click(await screen.findByRole('button', { name: 'Cancelar' }))
    expect(screen.queryByText('Confirmar restauração')).not.toBeInTheDocument()
    expect(await listNotes()).toHaveLength(1)
  })

  it('arquivo inválido mostra erro claro', async () => {
    const user = userEvent.setup()
    render(<App />)
    goTo('/configuracoes')
    await user.upload(screen.getByLabelText('Restaurar a partir de um arquivo'), fileFrom('não é json'))
    expect(await screen.findByRole('alert')).toHaveTextContent(/não é um JSON válido/)
  })

  it('apagar todos os dados pede confirmação', async () => {
    await createNote({ title: 'x' })
    const user = userEvent.setup()
    render(<App />)
    goTo('/configuracoes')
    await user.click(screen.getByRole('button', { name: 'Apagar todos os dados' }))
    await user.click(screen.getByRole('button', { name: 'Sim, apagar tudo' }))
    expect(await screen.findByText('Dados apagados')).toBeInTheDocument()
    expect(await listNotes()).toEqual([])
  })
})
