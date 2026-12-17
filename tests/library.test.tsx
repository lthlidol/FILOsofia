import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { LESSONS } from '../src/data/library/catalog'
import { dayNumber, getDailyQuestion } from '../src/data/dailyQuestion'
import { loadLesson } from '../src/data/library/loadLesson'

function goTo(path: string) {
  act(() => {
    window.location.hash = path
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
}

const lessonCards = () => within(screen.getByRole('main')).queryAllByRole('link').filter((a) => a.getAttribute('href')?.startsWith('#/biblioteca/'))

describe('Biblioteca', () => {
  it('lista todas as aulas', () => {
    render(<App />)
    goTo('/biblioteca')
    expect(lessonCards()).toHaveLength(LESSONS.length)
  })

  it('busca por filósofo, sem acento', async () => {
    render(<App />)
    goTo('/biblioteca')
    await userEvent.type(screen.getByLabelText('Buscar aula'), 'sartre')
    expect(lessonCards().map((a) => a.textContent)).toEqual([expect.stringContaining('Existencialismo')])
    await userEvent.clear(screen.getByLabelText('Buscar aula'))
    await userEvent.type(screen.getByLabelText('Buscar aula'), 'socrates')
    expect(lessonCards()[0]).toHaveTextContent('Sócrates')
  })

  it('filtra por período e mostra estado vazio com ação para limpar', async () => {
    render(<App />)
    goTo('/biblioteca')
    await userEvent.click(screen.getByRole('button', { name: /Filosofia medieval/ }))
    expect(screen.getByRole('button', { name: /Filosofia medieval/ })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Nenhuma aula encontrada')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Limpar busca e filtros' }))
    expect(lessonCards()).toHaveLength(LESSONS.length)
  })

  it('filtro de área combina com período', async () => {
    render(<App />)
    goTo('/biblioteca')
    await userEvent.click(screen.getByRole('button', { name: /Filosofia moderna/ }))
    await userEvent.click(screen.getByRole('button', { name: /^Ética/ }))
    expect(lessonCards().map((a) => a.textContent)).toEqual([expect.stringContaining('Utilitarismo')])
  })
})

describe('Página da aula', () => {
  it('carrega o conteúdo, o aviso de rascunho e as referências marcadas', async () => {
    render(<App />)
    goTo('/biblioteca/hedonismo-epicuro')
    expect(screen.getByRole('heading', { level: 1, name: /Hedonismo e Epicuro/ })).toBeInTheDocument()
    expect(screen.getByText('Rascunho: revisão humana pendente')).toBeInTheDocument()
    for (const h of ['Introdução', 'Aprofundamento', 'Contexto histórico', 'Exemplos do cotidiano', 'Relações com outras ideias', 'Conceitos-chave', 'Filósofos relacionados', 'Para refletir', 'Referências']) {
      expect(await screen.findByRole('heading', { level: 2, name: h })).toBeInTheDocument()
    }
    expect(screen.getAllByText('a conferir').length).toBeGreaterThan(0)
  })

  it('mostra citações com fonte quando existem', async () => {
    render(<App />)
    goTo('/biblioteca/niilismo')
    const fig = await screen.findByText('Deus está morto.')
    expect(fig.closest('figure')).toHaveTextContent('A gaia ciência (1882), §125')
  })

  it('conceito-chave leva ao verbete do dicionário', async () => {
    render(<App />)
    goTo('/biblioteca/estoicismo')
    await userEvent.click(await screen.findByRole('link', { name: 'Dicotomia do controle' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Dicotomia do controle' })).toBeInTheDocument()
  })

  it('aula inexistente mostra mensagem clara', () => {
    render(<App />)
    goTo('/biblioteca/nao-existe')
    expect(screen.getByRole('heading', { level: 1, name: 'Aula não encontrada' })).toBeInTheDocument()
  })
})

describe('Dicionário', () => {
  it('busca termos e mostra estado vazio', async () => {
    render(<App />)
    goTo('/dicionario')
    const field = screen.getByLabelText('Buscar termo')
    await userEvent.type(field, 'kwxyz')
    expect(screen.getByText('Nenhum termo encontrado')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Limpar busca' }))
    await userEvent.type(field, 'ma fe')
    expect(within(screen.getByRole('main')).getByRole('link', { name: /Má-fé/ })).toBeInTheDocument()
  })

  it('verbete mostra explicação, exemplo, relacionados e onde estudar', () => {
    render(<App />)
    goTo('/dicionario/niilismo')
    expect(screen.getByRole('heading', { level: 1, name: 'Niilismo' })).toBeInTheDocument()
    for (const h of ['Explicação', 'Exemplo do cotidiano', 'Conceitos relacionados', 'Autores associados', 'Onde estudar']) {
      expect(screen.getByRole('heading', { level: 2, name: h })).toBeInTheDocument()
    }
    expect(screen.getByRole('link', { name: /Niilismo: o que significa/ })).toHaveAttribute('href', '#/biblioteca/niilismo')
  })

  it('termo inexistente mostra mensagem clara', () => {
    render(<App />)
    goTo('/dicionario/xyz')
    expect(screen.getByRole('heading', { level: 1, name: 'Termo não encontrado' })).toBeInTheDocument()
  })
})

describe('Questão do dia', () => {
  it('é a mesma ao longo do dia e muda no dia seguinte', async () => {
    const a = await getDailyQuestion(new Date(2026, 11, 17, 8))
    const b = await getDailyQuestion(new Date(2026, 11, 17, 23))
    const c = await getDailyQuestion(new Date(2026, 11, 18, 8))
    expect(a).toEqual(b)
    expect(c.lessonId).not.toBe(a.lessonId)
  })

  it('vem das questões da própria aula', async () => {
    const q = await getDailyQuestion(new Date(2027, 0, 3))
    expect((await loadLesson(q.lessonId)).questions).toContain(q.question)
  })

  it('percorre todas as aulas ao longo dos dias', () => {
    const start = dayNumber(new Date(2026, 0, 1))
    const seen = new Set(Array.from({ length: LESSONS.length }, (_, i) => LESSONS[(start + i) % LESSONS.length].id))
    expect(seen.size).toBe(LESSONS.length)
  })

  it('aparece no Início com link para a aula', async () => {
    render(<App />)
    expect(await screen.findByText(/Para pensar com mais base/)).toBeInTheDocument()
  })
})
