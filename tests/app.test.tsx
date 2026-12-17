import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { ROUTES } from '../src/routes'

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

  it('todo link interno aponta para uma rota existente', () => {
    const valid = new Set([...ROUTES.map((r) => r.path), '/mais'])
    for (const path of [...valid]) {
      render(<App />)
      goTo(path)
      for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href^="#/"]')) {
        expect(valid).toContain(a.getAttribute('href')!.slice(1))
      }
    }
  })

  it('o Professor de IA não finge estar conectado', () => {
    render(<App />)
    goTo('/professor')
    expect(screen.getByText(/Desconectado/)).toBeInTheDocument()
  })
})
