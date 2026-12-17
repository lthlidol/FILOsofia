import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const css = readFileSync(resolve(__dirname, '../src/styles/global.css'), 'utf8')

/** Lê as variáveis de cor declaradas em :root no CSS real do app. */
function readTokens(source: string): Record<string, string> {
  const root = source.slice(source.indexOf(':root'), source.indexOf('}', source.indexOf(':root')))
  const tokens: Record<string, string> = {}
  for (const m of root.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) tokens[m[1]] = m[2]
  return tokens
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Razão de contraste da WCAG 2.x (1 a 21). */
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const t = readTokens(css)

describe('paleta', () => {
  it('usa exatamente as cores da especificação', () => {
    expect(t).toMatchObject({
      bg: '#121212',
      surface: '#1d1d1d',
      text: '#f2efe8',
      'text-muted': '#aaa69d',
      accent: '#c5a46d',
      divider: '#333333',
    })
  })

  // WCAG AA para texto comum: contraste mínimo de 4,5:1.
  it.each([
    ['text', 'bg'],
    ['text', 'surface'],
    ['text-muted', 'bg'],
    ['text-muted', 'surface'],
    ['accent', 'bg'],
    ['accent', 'surface'],
    ['bg', 'accent'], // texto do botão principal
    ['danger', 'surface'],
    ['danger', 'bg'],
    ['success', 'surface'],
  ])('%s sobre %s tem contraste ≥ 4,5:1', (fg, bg) => {
    expect(contrast(t[fg], t[bg])).toBeGreaterThanOrEqual(4.5)
  })

  // WCAG 1.4.11: contorno de campos e controles precisa de 3:1.
  it.each([['control-border', 'bg'], ['control-border', 'surface']])('%s sobre %s tem contraste ≥ 3:1', (fg, bg) => {
    expect(contrast(t[fg], t[bg])).toBeGreaterThanOrEqual(3)
  })
})
