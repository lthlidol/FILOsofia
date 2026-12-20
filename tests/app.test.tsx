import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { DICTIONARY } from '../src/data/dictionary'
import { EXERCISES } from '../src/data/exercises/catalog'
import { LESSONS } from '../src/data/library/catalog'
import { ROUTES } from '../src/routes'

function isValidPath(p: string): boolean {
  if (ROUTES.some((r) => r.path === p) || p === '/mais') return true
  const lesson = p.match(/^\/biblioteca\/([\w-]+)$/)
  if (lesson) return LESSONS.some((l) => l.id === lesson[1])
  const ex = p.match(/^\/exercicios\/([\w-]+)$/)
  if (ex) return EXERCISES.some((e) => e.id === ex[1])
  if (/^\/caderno\/[\w-]+$/.test(p)) return true
  const entry = p.match(/^\/dicionario\/([\w-]+)$/)
  return entry ? DICTIONARY.some((e) => e.id === entry[1]) : false
}

function goTo(path: string) {
  act(() => {
    window.location.hash = path
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
}

describe('App', () => {
  it('abre o Início por padrão', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Início' })).toBeInTheDocument()
  })

  it.each(ROUTES.map((r) => [r.path, r.label]))('a rota %s abre a página "%s"', (path, label) => {
    render(<App />)
    goTo(path)
    expect(screen.getByRole('heading', { level: 1, name: label })).toBeInTheDocument()
  })

  it('a página "Mais" lista as seções secundárias', () => {
    render(<App />)
    goTo('/mais')
    expect(screen.getByRole('heading', { level: 1, name: 'Mais' })).toBeInTheDocument()
    for (const r of ROUTES.filter((x) => !x.primaryOnMobile)) {
      expect(within(screen.getByRole('main')).getByRole('link', { name: r.label })).toBeInTheDocument()
    }
  })

  it('endereço desconhecido mostra "Página não encontrada"', () => {
    render(<App />)
    goTo('/nao-existe')
    expect(screen.getByRole('heading', { level: 1, name: 'Página não encontrada' })).toBeInTheDocument()
  })

  it('clicar no menu lateral navega e marca o item atual', async () => {
    const user = userEvent.setup()
    render(<App />)
    const menu = screen.getByRole('complementary', { name: 'Menu principal' })
    await user.click(within(menu).getByRole('link', { name: 'Caderno' }))
    // jsdom não dispara hashchange de forma síncrona ao clicar; aguardamos.
    expect(await screen.findByRole('heading', { level: 1, name: 'Caderno' })).toBeInTheDocument()
    expect(within(menu).getByRole('link', { name: 'Caderno' })).toHaveAttribute('aria-current', 'page')
  })

  it('todo link interno aponta para uma rota existente', async () => {
    const pages = [...ROUTES.map((r) => r.path), '/mais', ...LESSONS.map((l) => `/biblioteca/${l.id}`), ...DICTIONARY.map((e) => `/dicionario/${e.id}`), ...EXERCISES.map((e) => `/exercicios/${e.id}`)]
    for (const path of pages) {
      const { unmount } = render(<App />)
      goTo(path)
      if (path.startsWith('/biblioteca/')) await screen.findByRole('heading', { name: 'Referências' })
      if (path.startsWith('/exercicios/')) await screen.findByRole('heading', { name: 'Sua resposta' })
      for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href^="#/"]')) {
        expect(isValidPath(a.getAttribute('href')!.slice(1)), `${path} → ${a.getAttribute('href')}`).toBe(true)
      }
      unmount()
    }
  })

  it('o Professor de IA não finge estar conectado', async () => {
    render(<App />)
    goTo('/professor')
    expect(screen.getByText('Verificando a conexão com o Ollama…')).toBeInTheDocument()
    expect(await screen.findByText(/^Desconectado/)).toBeInTheDocument()
  })
})
