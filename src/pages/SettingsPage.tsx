import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'
import { StatusMessage } from '../components/StatusMessage'
import {
  backupFileName,
  clearAllData,
  countItems,
  exportBackup,
  parseBackup,
  restoreBackup,
  type BackupFile,
} from '../database/backup'
import { formatTime } from '../utils/date'

type Msg = { kind: 'success' | 'error'; title: string; text: string } | null

function describeCounts(b: BackupFile): string {
  const c = countItems(b.data)
  return `${c.notes} anotação(ões), ${c.answers} resposta(s) de exercício, ${c.lessonProgress} aula(s) com progresso e ${c.history} registro(s) de histórico`
}

/** Faz o navegador baixar o arquivo. */
function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function BackupSection() {
  const [msg, setMsg] = useState<Msg>(null)
  const [busy, setBusy] = useState<'export' | 'import' | 'clear' | null>(null)
  const [pending, setPending] = useState<BackupFile | null>(null)
  const [confirmClear, setConfirmClear] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const fileId = useId()

  const onExport = async () => {
    setBusy('export')
    setMsg(null)
    try {
      const backup = await exportBackup(__APP_VERSION__)
      download(backupFileName(), JSON.stringify(backup, null, 2))
      setMsg({ kind: 'success', title: 'Backup gerado', text: `O arquivo ${backupFileName()} contém ${describeCounts(backup)}. Guarde-o em um lugar seguro.` })
    } catch (e) {
      setMsg({ kind: 'error', title: 'Não foi possível exportar', text: (e as Error).message })
    } finally {
      setBusy(null)
    }
  }

  const onFile = async (file: File | undefined) => {
    setMsg(null)
    setPending(null)
    if (!file) return
    if (file.size > 20 * 1024 * 1024) {
      setMsg({ kind: 'error', title: 'Arquivo grande demais', text: 'Um backup do app costuma ter poucos kB. Verifique se escolheu o arquivo certo.' })
      return
    }
    try {
      setPending(parseBackup(await file.text()))
    } catch (e) {
      setMsg({ kind: 'error', title: 'Não foi possível ler o backup', text: (e as Error).message })
    } finally {
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  const onRestore = async () => {
    if (!pending) return
    setBusy('import')
    try {
      await restoreBackup(pending)
      setMsg({ kind: 'success', title: 'Backup restaurado', text: `Foram restaurados ${describeCounts(pending)}.` })
      setPending(null)
    } catch (e) {
      setMsg({ kind: 'error', title: 'A restauração falhou', text: `${(e as Error).message} Seus dados anteriores foram mantidos.` })
    } finally {
      setBusy(null)
    }
  }

  const onClear = async () => {
    setBusy('clear')
    try {
      await clearAllData()
      setMsg({ kind: 'success', title: 'Dados apagados', text: 'Anotações, respostas, progresso e histórico foram removidos deste aparelho.' })
    } catch (e) {
      setMsg({ kind: 'error', title: 'Não foi possível apagar', text: (e as Error).message })
    } finally {
      setBusy(null)
      setConfirmClear(false)
    }
  }

  return (
    <section className="card" aria-labelledby="backup">
      <h2 id="backup" className="card-title">Seus dados e backup</h2>
      <p className="muted">
        Anotações, respostas, progresso e histórico ficam só neste aparelho. Se você limpar os dados do
        navegador ou desinstalar o app, eles se perdem. Exporte um backup de vez em quando.
      </p>

      <div className="form-actions">
        <Button onClick={() => void onExport()} busy={busy === 'export'}>Exportar backup (JSON)</Button>
      </div>

      <div className="field">
        <label htmlFor={fileId} className="field-label">Restaurar a partir de um arquivo</label>
        <p className="field-hint" id={`${fileId}-dica`}>Escolha um arquivo gerado por "Exportar backup". Você verá um resumo antes de confirmar.</p>
        <input
          ref={fileRef}
          id={fileId}
          type="file"
          accept="application/json,.json"
          className="field-input"
          aria-describedby={`${fileId}-dica`}
          onChange={(e) => void onFile(e.target.files?.[0])}
        />
      </div>

      {pending ? (
        <StatusMessage
          kind="info"
          title="Confirmar restauração"
          actions={
            <>
              <Button variant="danger" onClick={() => void onRestore()} busy={busy === 'import'}>Substituir meus dados</Button>
              <Button variant="secondary" onClick={() => setPending(null)}>Cancelar</Button>
            </>
          }
        >
          <p>
            Backup de {pending.exportedAt ? formatTime(pending.exportedAt) : 'data desconhecida'} (versão {pending.appVersion}) com {describeCounts(pending)}.
          </p>
          <p><strong>Os dados atuais deste aparelho serão substituídos.</strong> Se quiser mantê-los, exporte um backup antes.</p>
        </StatusMessage>
      ) : null}

      {msg ? (
        <StatusMessage kind={msg.kind} title={msg.title}><p>{msg.text}</p></StatusMessage>
      ) : null}

      <div className="danger-zone">
        {confirmClear ? (
          <div className="form-actions">
            <span>Apagar todos os seus dados deste aparelho? Não é possível desfazer.</span>
            <Button variant="danger" onClick={() => void onClear()} busy={busy === 'clear'}>Sim, apagar tudo</Button>
            <Button variant="secondary" onClick={() => setConfirmClear(false)}>Cancelar</Button>
          </div>
        ) : (
          <Button variant="secondary" onClick={() => setConfirmClear(true)}>Apagar todos os dados</Button>
        )}
      </div>
    </section>
  )
}

type StorageInfo = { usage?: number; quota?: number; persisted?: boolean; supported: boolean }

function StorageSection() {
  const [info, setInfo] = useState<StorageInfo | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    const s = navigator.storage
    if (!s?.estimate) {
      void Promise.resolve().then(() => active && setInfo({ supported: false }))
      return () => {
        active = false
      }
    }
    Promise.all([s.estimate(), s.persisted?.() ?? Promise.resolve(undefined)])
      .then(([est, persisted]) => active && setInfo({ supported: true, usage: est.usage, quota: est.quota, persisted }))
      .catch(() => active && setInfo({ supported: false }))
    return () => {
      active = false
    }
  }, [])

  const askPersist = async () => {
    try {
      const ok = await navigator.storage.persist()
      setInfo((i) => (i ? { ...i, persisted: ok } : i))
      if (!ok) setError('O navegador não concedeu o armazenamento persistente. Mantenha backups em dia.')
    } catch {
      setError('Não foi possível pedir armazenamento persistente.')
    }
  }

  if (!info) return null
  const mb = (n?: number) => (n === undefined ? '?' : (n / 1024 / 1024).toFixed(1).replace('.', ','))
  return (
    <section className="card" aria-labelledby="armazenamento">
      <h2 id="armazenamento" className="card-title">Armazenamento</h2>
      {!info.supported ? (
        <p className="muted">Este navegador não informa o espaço usado.</p>
      ) : (
        <>
          <p className="muted">Em uso: {mb(info.usage)} MB (o navegador permite até cerca de {mb(info.quota)} MB).</p>
          {info.persisted === true ? (
            <p className="muted">Armazenamento persistente: ativado. O navegador não apagará os dados sozinho para liberar espaço.</p>
          ) : info.persisted === false && 'persist' in navigator.storage ? (
            <>
              <p className="muted">
                Armazenamento persistente: desativado. Em pouco espaço, o navegador pode apagar dados de sites.
              </p>
              <div className="form-actions"><Button variant="secondary" onClick={() => void askPersist()}>Pedir armazenamento persistente</Button></div>
            </>
          ) : null}
          {error ? <p className="field-error" role="alert">{error}</p> : null}
        </>
      )}
    </section>
  )
}

export function SettingsPage() {
  return (
    <>
      <PageHeader title="Configurações" />
      <BackupSection />
      <StorageSection />
      <PlannedNotice stage="Etapa 7">
        <p>
          Aqui ficará o endereço do computador que executa o Ollama (no Android, "localhost" aponta
          para o próprio celular, não para o notebook).
        </p>
      </PlannedNotice>
      <section className="card">
        <h2 className="card-title">Sobre</h2>
        <p className="muted">
          Filosofia — versão {__APP_VERSION__}. Uso pessoal, sem publicidade, sem
          assinatura e sem envio de dados a terceiros.
        </p>
      </section>
    </>
  )
}
