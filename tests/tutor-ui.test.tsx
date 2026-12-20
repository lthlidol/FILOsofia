import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import App from '../src/App'
import { getAiSettings, saveAiSettings } from '../src/ai/settings'
import { listNotes } from '../src/database/notes'
import { installFakeOllama } from './fakeOllama'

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

const MODEL = 'modelo-teste:1b'

describe('professor de IA: sem servidor', () => {
  it('mostra "Desconectado", diagnóstico e não deixa enviar', async () => {
    const { container } = render(<App />)
    goTo('/professor')
    expect(await screen.findByText(/^Desconectado — Não foi possível alcançar o Ollama/)).toBeInTheDocument()
    expect(screen.getByText(/O restante do app continua funcionando/)).toBeInTheDocument()
    expect(screen.getByLabelText('Sua mensagem')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeDisabled()
    expect(screen.queryByText(/Gerado por IA/)).not.toBeInTheDocument()
    await noAxeViolations(container)
  })

  it('"Tentar de novo" reconecta quando o Ollama é aberto', async () => {
    const user = userEvent.setup()
    saveAiSettings({ baseUrl: 'http://localhost:11434', model: MODEL })
    render(<App />)
    goTo('/professor')
    await screen.findByText(/^Desconectado/)
    installFakeOllama({ models: [{ name: MODEL }] })
    await user.click(screen.getByRole('button', { name: 'Tentar de novo' }))
    expect(await screen.findByText(/Conectado ao Ollama/)).toBeInTheDocument()
    expect(screen.getByLabelText('Sua mensagem')).toBeEnabled()
  })

  it('Ollama sem o modelo escolhido pede para escolher outro', async () => {
    saveAiSettings({ baseUrl: 'http://localhost:11434', model: 'sumiu:1b' })
    installFakeOllama({ models: [{ name: MODEL }] })
    render(<App />)
    goTo('/professor')
    expect(await screen.findByText('O modelo "sumiu:1b" não está instalado')).toBeInTheDocument()
    expect(screen.getByLabelText('Sua mensagem')).toBeDisabled()
  })
})

describe('professor de IA: conectado', () => {
  it('envia a pergunta com o modo escolhido, mostra a resposta e salva no caderno', async () => {
    const user = userEvent.setup()
    saveAiSettings({ baseUrl: 'http://localhost:11434', model: MODEL })
    const { calls } = installFakeOllama({ models: [{ name: MODEL }], reply: ['Boa pergunta. ', '**Hedonismo** não implica niilismo.\n\n- ponto um\n- ponto dois'] })
    const { container } = render(<App />)
    goTo('/professor')
    await screen.findByText(/Conectado ao Ollama/)

    await user.click(screen.getByRole('button', { name: 'Debatedor' }))
    await user.click(screen.getByRole('button', { name: 'Aprofundada' }))
    fireEvent.change(screen.getByLabelText('Sua mensagem'), { target: { value: 'Quem busca prazer é niilista?' } })
    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    expect(await screen.findByText(/Gerado por IA/)).toBeInTheDocument()
    const conversa = screen.getByRole('heading', { name: 'Conversa' }).parentElement!
    expect(within(conversa).getByText('Hedonismo').tagName).toBe('STRONG')
    expect(screen.getByText('ponto um').tagName).toBe('LI')
    expect(screen.getByText(/Professor de IA · Debatedor/)).toBeInTheDocument()

    const chat = calls.find((c) => c.url.endsWith('/api/chat'))!.body as { model: string; messages: { role: string; content: string }[] }
    expect(chat.model).toBe(MODEL)
    expect(chat.messages[0].content).toMatch(/Modo DEBATEDOR/)
    expect(chat.messages[0].content).toMatch(/até 500 palavras/)
    expect(chat.messages.at(-1)).toEqual({ role: 'user', content: 'Quem busca prazer é niilista?' })
    await noAxeViolations(container)

    await user.click(screen.getByRole('button', { name: 'Salvar no caderno' }))
    expect(await screen.findByRole('link', { name: /Salvo no caderno/ })).toBeInTheDocument()
    const [note] = await listNotes()
    expect(note.title).toBe('Professor de IA: Quem busca prazer é niilista?')
    expect(note.body).toMatch(/GERADA POR IA/)
  })

  it('texto com HTML vindo do modelo aparece como texto, nunca como código', async () => {
    const user = userEvent.setup()
    saveAiSettings({ baseUrl: 'http://localhost:11434', model: MODEL })
    installFakeOllama({ models: [{ name: MODEL }], reply: ['<img src=x onerror="alert(1)"> <script>alert(2)</script>'] })
    const { container } = render(<App />)
    goTo('/professor')
    await screen.findByText(/Conectado ao Ollama/)
    fireEvent.change(screen.getByLabelText('Sua mensagem'), { target: { value: 'teste' } })
    await user.click(screen.getByRole('button', { name: 'Enviar' }))
    expect(await screen.findByText(/<img src=x onerror/)).toBeInTheDocument()
    expect(container.querySelector('main img, main script')).toBeNull()
  })

  it('"Parar resposta" interrompe e mantém o que já chegou', async () => {
    const user = userEvent.setup()
    saveAiSettings({ baseUrl: 'http://localhost:11434', model: MODEL })
    installFakeOllama({ models: [{ name: MODEL }], reply: ['Começo da resposta'], hang: true })
    render(<App />)
    goTo('/professor')
    await screen.findByText(/Conectado ao Ollama/)
    fireEvent.change(screen.getByLabelText('Sua mensagem'), { target: { value: 'pergunta longa' } })
    await user.click(screen.getByRole('button', { name: 'Enviar' }))
    await screen.findByText('Começo da resposta')
    await user.click(screen.getByRole('button', { name: 'Parar resposta' }))
    expect(await screen.findByText('Resposta interrompida.')).toBeInTheDocument()
    expect(screen.getByText('Começo da resposta')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Enviar' })).toBeInTheDocument()
  })

  it('erro do Ollama aparece na resposta, sem texto inventado', async () => {
    const user = userEvent.setup()
    saveAiSettings({ baseUrl: 'http://localhost:11434', model: MODEL })
    installFakeOllama({ models: [{ name: MODEL }], chatStatus: 500, chatError: 'out of memory' })
    render(<App />)
    goTo('/professor')
    await screen.findByText(/Conectado ao Ollama/)
    fireEvent.change(screen.getByLabelText('Sua mensagem'), { target: { value: 'oi' } })
    await user.click(screen.getByRole('button', { name: 'Enviar' }))
    expect(await screen.findByText(/out of memory/)).toBeInTheDocument()
    expect(screen.queryByText(/Gerado por IA/)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Salvar no caderno' })).not.toBeInTheDocument()
  })
})

describe('Configurações do professor de IA', () => {
  it('testa a conexão, lista os modelos e salva a escolha', async () => {
    const user = userEvent.setup()
    installFakeOllama({ version: '0.9.9', models: [{ name: 'a:1b', size: 1.3e9, details: { parameter_size: '1B' } }, { name: MODEL }] })
    const { container } = render(<App />)
    goTo('/configuracoes')
    await user.click(screen.getByRole('button', { name: 'Testar conexão' }))
    expect(await screen.findByText('Conectado ao Ollama 0.9.9')).toBeInTheDocument()
    const select = screen.getByLabelText('Modelo')
    expect(within(select).getByRole('option', { name: 'a:1b · 1B · 1,3 GB' })).toBeInTheDocument()
    await user.selectOptions(select, MODEL)
    await user.click(screen.getByRole('button', { name: 'Salvar configuração' }))
    expect(screen.getByText('Configuração salva.')).toBeInTheDocument()
    expect(getAiSettings()).toEqual({ baseUrl: 'http://localhost:11434', model: MODEL })
    expect(JSON.parse(localStorage.getItem('filosofia.ia')!)).toEqual({ baseUrl: 'http://localhost:11434', model: MODEL })
    await noAxeViolations(container)
  })

  it('recusa endereço da internet sem tentar conectar', async () => {
    const user = userEvent.setup()
    const { fetchMock } = installFakeOllama()
    render(<App />)
    goTo('/configuracoes')
    const field = screen.getByLabelText('Endereço do Ollama')
    await user.clear(field)
    await user.type(field, 'http://8.8.8.8:11434')
    await user.click(screen.getByRole('button', { name: 'Testar conexão' }))
    expect(screen.getByText(/só são aceitos endereços da rede local/)).toBeInTheDocument()
    expect(field).toHaveAttribute('aria-invalid', 'true')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('falha de conexão mostra o diagnóstico', async () => {
    const user = userEvent.setup()
    render(<App />)
    goTo('/configuracoes')
    await user.click(screen.getByRole('button', { name: 'Testar conexão' }))
    expect(await screen.findByText(/Não foi possível alcançar o Ollama em http:\/\/localhost:11434/)).toBeInTheDocument()
  })

  it('a configuração da IA não entra no backup', async () => {
    saveAiSettings({ baseUrl: 'http://192.168.0.5:11434', model: MODEL })
    const { exportBackup } = await import('../src/database/backup')
    const text = JSON.stringify(await exportBackup('teste'))
    expect(text).not.toContain('192.168.0.5')
  })
})
