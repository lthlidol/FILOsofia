import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { getAnswer } from '../src/database/answers'
import { closeDB } from '../src/database/db'
import { EXERCISES, getExercise } from '../src/data/exercises/catalog'

function goTo(path: string) {
  act(() => {
    window.location.hash = path
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
}

const ID = 'sou-assim-mesmo'
const ex = getExercise(ID)!
const field = (i: number) => screen.getByLabelText(new RegExp(`^${i + 1}\\. `))

async function openExercise() {
  const view = render(<App />)
  goTo(`/exercicios/${ID}`)
  await screen.findByRole('heading', { name: 'Sua resposta' })
  return view
}

describe('lista de exercícios', () => {
  it('mostra todos, com andamento', async () => {
    render(<App />)
    goTo('/exercicios')
    const main = screen.getByRole('main')
    expect(within(main).getAllByRole('link')).toHaveLength(EXERCISES.length)
    expect(await within(main).findAllByText('Não iniciado')).toHaveLength(EXERCISES.length)
  })

  it('aparece ligado à aula correspondente', async () => {
    render(<App />)
    goTo('/biblioteca/existencialismo')
    expect(await screen.findByRole('link', { name: '"Eu sou assim mesmo"' })).toHaveAttribute('href', `#/exercicios/${ID}`)
  })
})

describe('página do exercício', () => {
  it('salva automaticamente e recupera o texto ao reabrir', async () => {
    const view = await openExercise()
    fireEvent.change(field(0), { target: { value: 'Rascunho da interpretação' } })
    expect(screen.getByText('Alterações ainda não salvas…')).toBeInTheDocument()
    expect(await screen.findByText(/Salvo neste aparelho em/, {}, { timeout: 3000 })).toBeInTheDocument()
    expect((await getAnswer(ID))?.fields.interpretacao).toBe('Rascunho da interpretação')

    // "Fecha e abre o aplicativo"
    view.unmount()
    await closeDB()
    await openExercise()
    expect(field(0)).toHaveValue('Rascunho da interpretação')
  })

  it('não conclui com partes em branco e aponta o que falta', async () => {
    await openExercise()
    fireEvent.change(field(0), { target: { value: 'Só a primeira parte.' } })
    await userEvent.click(screen.getByRole('button', { name: 'Concluir e ver retorno' }))
    expect(screen.getByRole('alert')).toHaveTextContent(`Faltam ${ex.prompts.length - 1} parte(s)`)
    expect(screen.getAllByText('Responda esta parte para concluir.')).toHaveLength(ex.prompts.length - 1)
    expect(screen.queryByRole('heading', { name: 'Retorno' })).not.toBeInTheDocument()
  })

  it('conclui, mostra retorno estrutural, perspectivas e salva a autoavaliação', async () => {
    await openExercise()
    ex.prompts.forEach((p, i) => {
      const text = p.id === 'objecao' ? 'Curta.' : `Resposta sobre má-fé e liberdade. ${'razão '.repeat(p.minWords)}`
      fireEvent.change(field(i), { target: { value: text } })
    })
    await userEvent.click(screen.getByRole('button', { name: 'Concluir e ver retorno' }))
    const retorno = await screen.findByRole('heading', { name: 'Retorno' })
    const section = retorno.closest('section')!
    expect(within(section).getByText('Retorno automático: só verifica a estrutura')).toBeInTheDocument()
    expect(within(section).getByText(/resposta curta \(1 de cerca de 20/)).toBeInTheDocument()
    expect(within(section).getByText(/Conceitos da aula que você usou: Má-fé/)).toBeInTheDocument()
    expect(within(section).getByRole('heading', { name: 'Uma leitura sartriana' })).toBeInTheDocument()
    expect(within(section).getByRole('heading', { name: 'Armadilhas conceituais deste tema' })).toBeInTheDocument()

    const a = await getAnswer(ID)
    expect(a?.status).toBe('concluida')
    expect(a?.revisions).toHaveLength(1)

    await userEvent.click(within(section).getByLabelText(/Minha tese está clara/))
    await waitFor(async () => expect((await getAnswer(ID))?.selfCheck).toEqual(['tese']), { timeout: 3000 })

    goTo('/exercicios')
    expect(await screen.findByText('Concluído')).toBeInTheDocument()
  })

  it('apaga a resposta só depois de confirmar', async () => {
    await openExercise()
    fireEvent.change(field(0), { target: { value: 'algo' } })
    await screen.findByText(/Salvo neste aparelho em/, {}, { timeout: 3000 })
    await userEvent.click(screen.getByRole('button', { name: 'Apagar minha resposta' }))
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(await getAnswer(ID)).toBeDefined()
    await userEvent.click(screen.getByRole('button', { name: 'Apagar minha resposta' }))
    await userEvent.click(screen.getByRole('button', { name: 'Sim, apagar' }))
    await waitFor(async () => expect(await getAnswer(ID)).toBeUndefined())
    expect(field(0)).toHaveValue('')
  })

  it('sem armazenamento disponível, avisa claramente e mantém o texto na tela', async () => {
    const original = globalThis.indexedDB
    // @ts-expect-error simula navegador sem IndexedDB
    delete globalThis.indexedDB
    try {
      await openExercise()
      expect(screen.getByText('Não foi possível ler sua resposta salva')).toBeInTheDocument()
      fireEvent.change(field(0), { target: { value: 'texto importante' } })
      expect(await screen.findByText('Sua resposta não foi salva', {}, { timeout: 3000 })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Tentar salvar de novo' })).toBeInTheDocument()
      expect(field(0)).toHaveValue('texto importante')
    } finally {
      globalThis.indexedDB = original
    }
  })

  it('exercício inexistente mostra mensagem clara', () => {
    render(<App />)
    goTo('/exercicios/nao-existe')
    expect(screen.getByRole('heading', { level: 1, name: 'Exercício não encontrado' })).toBeInTheDocument()
  })
})
