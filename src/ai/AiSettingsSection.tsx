import { useId, useState } from 'react'
import { Button } from '../components/Button'
import { StatusMessage } from '../components/StatusMessage'
import { TextField } from '../components/TextField'
import { DEFAULT_OLLAMA_URL, validateAddress } from './address'
import { diagnose, type Diagnosis } from './diagnose'
import { checkConnection, type ConnectionInfo, type OllamaModel } from './ollama'
import { saveAiSettings, useAiSettings } from './settings'

function describeModel(m: OllamaModel): string {
  const gb = m.size ? `${(m.size / 1e9).toFixed(1).replace('.', ',')} GB` : ''
  return [m.name, m.parameterSize, m.quantization, gb].filter(Boolean).join(' · ')
}

type Test = { kind: 'idle' } | { kind: 'testing' } | { kind: 'ok'; info: ConnectionInfo } | { kind: 'fail'; diagnosis: Diagnosis }

/** Configurações do professor de IA: endereço do Ollama, teste de conexão e escolha do modelo. */
export function AiSettingsSection() {
  const saved = useAiSettings()
  const [address, setAddress] = useState(saved.baseUrl)
  const [model, setModel] = useState(saved.model)
  const [addressError, setAddressError] = useState<string | undefined>()
  const [test, setTest] = useState<Test>({ kind: 'idle' })
  const [savedMsg, setSavedMsg] = useState(false)
  const selectId = useId()

  const runTest = async () => {
    setSavedMsg(false)
    const addr = validateAddress(address)
    if (!addr.ok) {
      setAddressError(addr.error)
      setTest({ kind: 'idle' })
      return
    }
    setAddressError(undefined)
    setAddress(addr.url)
    setTest({ kind: 'testing' })
    try {
      const info = await checkConnection(addr.url)
      setTest({ kind: 'ok', info })
      if (!info.models.some((m) => m.name === model)) setModel(info.models[0]?.name ?? '')
    } catch (e) {
      setTest({ kind: 'fail', diagnosis: diagnose(e, addr.url) })
    }
  }

  const save = () => {
    const addr = validateAddress(address)
    if (!addr.ok) {
      setAddressError(addr.error)
      return
    }
    setAddressError(undefined)
    saveAiSettings({ baseUrl: addr.url, model })
    setSavedMsg(true)
  }

  const models = test.kind === 'ok' ? test.info.models : []
  const changed = address !== saved.baseUrl || model !== saved.model

  return (
    <section className="card" aria-labelledby="ia">
      <h2 id="ia" className="card-title">Professor de IA (Ollama)</h2>
      <p className="muted">
        O professor usa o Ollama instalado no seu computador. Nada é enviado para a internet.
        Estas configurações ficam só neste aparelho e não entram no backup.
      </p>

      <TextField
        label="Endereço do Ollama"
        hint={`No próprio notebook: ${DEFAULT_OLLAMA_URL}. No celular, "localhost" é o próprio celular: use o IP do notebook na rede de casa (Etapa 7). Só endereços da rede local são aceitos.`}
        value={address}
        onChange={(e) => { setAddress(e.target.value); setSavedMsg(false) }}
        error={addressError}
        inputMode="url"
        autoComplete="off"
        spellCheck={false}
      />
      <div className="form-actions">
        <Button variant="secondary" onClick={() => void runTest()} busy={test.kind === 'testing'}>Testar conexão</Button>
      </div>

      {test.kind === 'fail' ? (
        <StatusMessage kind="error" title={test.diagnosis.title}>
          <ul className="bullet-list">{test.diagnosis.steps.map((s) => <li key={s}>{s}</li>)}</ul>
        </StatusMessage>
      ) : null}
      {test.kind === 'ok' ? (
        <StatusMessage kind="success" title={`Conectado ao Ollama ${test.info.version}`}>
          <p>
            {test.info.models.length === 0
              ? 'Nenhum modelo instalado ainda. Veja como instalar em docs/ia-local.md.'
              : `${test.info.models.length} modelo(s) instalado(s).`}
          </p>
        </StatusMessage>
      ) : null}

      {models.length > 0 ? (
        <div className="field">
          <label htmlFor={selectId} className="field-label">Modelo</label>
          <select id={selectId} className="field-input" value={model} onChange={(e) => { setModel(e.target.value); setSavedMsg(false) }}>
            {models.map((m) => <option key={m.name} value={m.name}>{describeModel(m)}</option>)}
          </select>
        </div>
      ) : saved.model ? (
        <p className="muted">Modelo salvo: <strong>{saved.model}</strong>. Teste a conexão para trocar.</p>
      ) : (
        <p className="muted">Teste a conexão para ver os modelos instalados e escolher um.</p>
      )}

      <div className="form-actions">
        <Button onClick={save} disabled={!changed}>Salvar configuração</Button>
      </div>
      {savedMsg ? <p className="muted" role="status">Configuração salva.</p> : null}
    </section>
  )
}
