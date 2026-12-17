import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '../src/components/Button'
import { ErrorBoundary } from '../src/components/ErrorBoundary'
import { StatusMessage } from '../src/components/StatusMessage'
import { TextField } from '../src/components/TextField'

describe('Button', () => {
  it('executa a ação ao clicar', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Salvar</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('quando ocupado, mostra "Aguarde…" e não aceita cliques', async () => {
    const onClick = vi.fn()
    render(<Button busy onClick={onClick}>Salvar</Button>)
    const btn = screen.getByRole('button', { name: 'Aguarde…' })
    expect(btn).toBeDisabled()
    expect(btn).toHaveAttribute('aria-busy', 'true')
    await userEvent.click(btn)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('não envia formulários por acidente (type="button" por padrão)', () => {
    render(<Button>Ok</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })
})

describe('StatusMessage', () => {
  it('erro é anunciado como alerta', () => {
    render(<StatusMessage kind="error">Falhou ao salvar.</StatusMessage>)
    expect(screen.getByRole('alert')).toHaveTextContent('Algo deu errado')
    expect(screen.getByRole('alert')).toHaveTextContent('Falhou ao salvar.')
  })

  it.each(['loading', 'empty', 'success', 'info'] as const)('%s é anunciado como status', (kind) => {
    render(<StatusMessage kind={kind} title="Título" />)
    expect(screen.getByRole('status')).toHaveTextContent('Título')
  })
})

describe('TextField', () => {
  it('liga rótulo, dica e erro ao campo', () => {
    render(<TextField label="Termo" hint="Ex.: ética" error="Digite ao menos 2 letras" />)
    const input = screen.getByLabelText('Termo')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('Ex.: ética Digite ao menos 2 letras')
  })

  it('versão de várias linhas usa textarea', async () => {
    render(<TextField label="Anotação" multiline />)
    const area = screen.getByLabelText('Anotação')
    expect(area.tagName).toBe('TEXTAREA')
    await userEvent.type(area, 'linha 1')
    expect(area).toHaveValue('linha 1')
  })
})

describe('ErrorBoundary', () => {
  it('mostra mensagem de erro e permite tentar novamente', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    let fail = true
    function Fragil() {
      if (fail) throw new Error('falha de teste')
      return <p>Conteúdo recuperado</p>
    }
    render(<ErrorBoundary><Fragil /></ErrorBoundary>)
    expect(screen.getByRole('alert')).toHaveTextContent('Esta tela não pôde ser exibida')
    expect(screen.getByRole('alert')).toHaveTextContent('falha de teste')

    fail = false
    await userEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }))
    expect(screen.getByText('Conteúdo recuperado')).toBeInTheDocument()
    vi.restoreAllMocks()
  })
})
