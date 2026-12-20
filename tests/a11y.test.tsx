import { act, render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { MORE_PATH, ROUTES } from '../src/routes'

function goTo(path: string) {
  act(() => {
    window.location.hash = path
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
}

const PATHS = [
  ...ROUTES.map((r) => r.path),
  MORE_PATH,
  '/nao-existe',
  '/biblioteca/existencialismo',
  '/biblioteca/nao-existe',
  '/dicionario/hedonismo',
  '/exercicios/prazer-e-responsabilidade',
  '/exercicios/nao-existe',
  '/caderno/nao-existe',
]

describe('acessibilidade (axe-core)', () => {
  it.each(PATHS)('a página %s não tem violações', async (path) => {
    const { container } = render(<App />)
    goTo(path)
    if (path === '/biblioteca/existencialismo') await screen.findByRole('heading', { name: 'Referências' })
    if (path === '/exercicios/prazer-e-responsabilidade') await screen.findByRole('heading', { name: 'Sua resposta' })
    if (path === '/') await screen.findByText(/Para pensar com mais base/)
    const result = await axe.run(container, {
      // jsdom não calcula cores nem layout; o contraste é testado em contrast.test.ts.
      rules: { 'color-contrast': { enabled: false } },
    })
    const resumo = result.violations.map((v) => `${v.id}: ${v.help}`)
    expect(resumo).toEqual([])
  })

  it('ao trocar de página, o foco vai para o conteúdo principal', () => {
    render(<App />)
    goTo('/biblioteca')
    expect(screen.getByRole('main')).toHaveFocus()
  })

  it('cada página tem exatamente um título principal (h1)', () => {
    for (const path of PATHS) {
      const { unmount } = render(<App />)
      goTo(path)
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
      unmount()
    }
  })
})
