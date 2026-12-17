import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'

export function SettingsPage() {
  return (
    <>
      <PageHeader title="Configurações" />
      <PlannedNotice stage="Etapas 5 e 7">
        <p>
          Aqui ficarão o endereço do computador que executa o Ollama (no Android,
          "localhost" aponta para o próprio celular, não para o notebook) e o
          backup/restauração dos seus dados.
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
