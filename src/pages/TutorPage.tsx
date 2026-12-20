import { useEffect, useRef, useState } from 'react'
import { RichText } from '../ai/RichText'
import { noteFromAnswer } from '../ai/noteFromAnswer'
import { MODES, getMode, type Depth, type TutorMode } from '../ai/prompts'
import { useAiSettings } from '../ai/settings'
import { useConnection, type ConnectionState } from '../ai/useConnection'
import { useTutorChat, type TutorMessage } from '../ai/useTutorChat'
import { Button } from '../components/Button'
import { Link } from '../components/Link'
import { PageHeader } from '../components/PageHeader'
import { StatusMessage } from '../components/StatusMessage'
import { TextField } from '../components/TextField'
import { createNote } from '../database/notes'
import { formatTime } from '../utils/date'

function ConnectionStatus({ state, model, onRetry }: { state: ConnectionState; model: string; onRetry: () => void }) {
  if (state.kind === 'checking') return <StatusMessage kind="loading" title="Verificando a conexão com o Ollama…" />
  if (state.kind === 'disconnected') {
    return (
      <StatusMessage
        kind="error"
        title={`Desconectado — ${state.diagnosis.title}`}
        actions={<><Button onClick={onRetry}>Tentar de novo</Button><Link to="/configuracoes" className="btn btn-secondary">Configurações</Link></>}
      >
        <p>O professor de IA não está disponível. O restante do app continua funcionando normalmente.</p>
        <ul className="bullet-list">{state.diagnosis.steps.map((s) => <li key={s}>{s}</li>)}</ul>
      </StatusMessage>
    )
  }
  if (!model || !state.modelInstalled) {
    return (
      <StatusMessage kind="info" title={model ? `O modelo "${model}" não está instalado` : 'Escolha um modelo'}
        actions={<><Link to="/configuracoes" className="btn btn-primary">Escolher modelo</Link><Button variant="secondary" onClick={onRetry}>Verificar de novo</Button></>}>
        <p>
          O Ollama {state.info.version} está respondendo
          {state.info.models.length === 0 ? ', mas não há nenhum modelo instalado. Veja docs/ia-local.md para instalar um.' : '. Escolha um dos modelos instalados em Configurações.'}
        </p>
      </StatusMessage>
    )
  }
  return (
    <p className="connection-ok" role="status">
      <span aria-hidden="true">●</span> Conectado ao Ollama {state.info.version} · modelo <strong>{model}</strong>
    </p>
  )
}

function Answer({ msg, question }: { msg: TutorMessage; question?: TutorMessage }) {
  const [saved, setSaved] = useState<{ id: string } | { error: string } | null>(null)
  const save = async () => {
    try {
      const note = await createNote(noteFromAnswer(question, msg))
      setSaved({ id: note.id })
    } catch (e) {
      setSaved({ error: (e as Error).message })
    }
  }
  return (
    <>
      <p className="msg-meta">
        Professor de IA · {getMode(msg.mode).label} · <span className="muted">{msg.model}</span>
      </p>
      {msg.content ? <div className="msg-text"><RichText text={msg.content} /></div> : null}
      {msg.status === 'streaming' && !msg.content ? <p className="muted">Pensando… (a primeira resposta pode demorar enquanto o modelo carrega)</p> : null}
      {msg.status === 'stopped' ? <p className="muted">Resposta interrompida.</p> : null}
      {msg.status === 'error' && msg.error ? (
        <StatusMessage kind="error" title={msg.error.title}>
          <ul className="bullet-list">{msg.error.steps.map((s) => <li key={s}>{s}</li>)}</ul>
        </StatusMessage>
      ) : null}
      {msg.status === 'done' || (msg.status === 'stopped' && msg.content) ? (
        <div className="msg-footer">
          <p className="ai-label">Gerado por IA. Pode conter erros: confira em fontes confiáveis.</p>
          {saved && 'id' in saved ? (
            <p role="status"><Link to={`/caderno/${saved.id}`}>Salvo no caderno — abrir anotação</Link></p>
          ) : (
            <Button variant="secondary" onClick={() => void save()}>Salvar no caderno</Button>
          )}
          {saved && 'error' in saved ? <p className="field-error" role="alert">{saved.error}</p> : null}
        </div>
      ) : null}
    </>
  )
}

export function TutorPage() {
  const settings = useAiSettings()
  const { state, retry } = useConnection(settings.baseUrl, settings.model)
  const chat = useTutorChat(settings.baseUrl, settings.model)
  const [mode, setMode] = useState<TutorMode>('professor')
  const [depth, setDepth] = useState<Depth>('curta')
  const [text, setText] = useState('')
  const [announce, setAnnounce] = useState('')
  const endRef = useRef<HTMLDivElement>(null)
  const ready = state.kind === 'connected' && state.modelInstalled && Boolean(settings.model)
  const last = chat.messages[chat.messages.length - 1]

  useEffect(() => {
    if (last?.role !== 'assistant') return
    const msg = last.status === 'streaming' ? 'Respondendo…' : last.status === 'done' ? 'Resposta pronta.' : last.status === 'error' ? 'A resposta falhou.' : 'Resposta interrompida.'
    const t = setTimeout(() => setAnnounce(msg), 0)
    return () => clearTimeout(t)
  }, [last?.role, last?.status])

  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: 'nearest' })
  }, [chat.messages.length])

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!ready || chat.busy || !text.trim()) return
    void chat.send(text, mode, depth)
    setText('')
  }

  return (
    <>
      <PageHeader title="Professor de IA" subtitle="Um modelo de linguagem rodando no seu próprio computador, pelo Ollama." />
      <ConnectionStatus state={state} model={settings.model} onRetry={retry} />

      <fieldset className="chips">
        <legend className="chips-legend">Modo</legend>
        <div className="chips-row">
          {MODES.map((m) => (
            <button key={m.id} type="button" className="chip" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
              {m.label}
            </button>
          ))}
        </div>
        <p className="muted mode-desc">{getMode(mode).description}</p>
      </fieldset>

      <fieldset className="chips">
        <legend className="chips-legend">Tamanho da resposta</legend>
        <div className="chips-row">
          <button type="button" className="chip" aria-pressed={depth === 'curta'} onClick={() => setDepth('curta')}>Curta</button>
          <button type="button" className="chip" aria-pressed={depth === 'aprofundada'} onClick={() => setDepth('aprofundada')}>Aprofundada</button>
        </div>
      </fieldset>

      {chat.messages.length > 0 ? (
        <section aria-labelledby="conversa">
          <h2 id="conversa">Conversa</h2>
          <ol className="chat">
            {chat.messages.map((m, i) => (
              <li key={m.id} className={`msg msg-${m.role}`}>
                {m.role === 'user' ? (
                  <>
                    <p className="msg-meta">Você · <time dateTime={m.at}>{formatTime(m.at)}</time></p>
                    <div className="msg-text"><RichText text={m.content} /></div>
                  </>
                ) : (
                  <Answer msg={m} question={chat.messages[i - 1]} />
                )}
              </li>
            ))}
          </ol>
          <div ref={endRef} />
        </section>
      ) : null}
      <p className="visually-hidden" role="status" aria-live="polite">{announce}</p>

      <form className="chat-form" onSubmit={submit}>
        <TextField
          multiline
          label="Sua mensagem"
          hint={ready ? 'Ctrl + Enter envia.' : 'Disponível quando o professor estiver conectado.'}
          placeholder={getMode(mode).placeholder}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submit()
          }}
          rows={3}
          disabled={!ready}
          maxLength={4000}
        />
        <div className="form-actions">
          {chat.busy ? (
            <Button variant="danger" onClick={chat.stop}>Parar resposta</Button>
          ) : (
            <Button type="submit" disabled={!ready || !text.trim()}>Enviar</Button>
          )}
          {chat.messages.length > 0 ? <Button variant="secondary" onClick={chat.clear}>Limpar conversa</Button> : null}
        </div>
        <p className="muted small">
          A conversa não é guardada: ela some ao sair desta tela. Use "Salvar no caderno" para guardar uma resposta.
          Nada é enviado para a internet; tudo vai só para o Ollama no endereço configurado.
        </p>
      </form>
    </>
  )
}
