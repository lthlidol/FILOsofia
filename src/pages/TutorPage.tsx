import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'
import { StatusMessage } from '../components/StatusMessage'

const MODES = [
  ['Professor', 'explica conceitos e autores'],
  ['Socrático', 'faz perguntas para ajudar você a elaborar o raciocínio'],
  ['Debatedor', 'apresenta objeções e contrapontos'],
  ['Contextualizador histórico', 'explica época, contexto e influência'],
  ['Avaliador de argumentos', 'analisa clareza, coerência, premissas e objeções'],
]

export function TutorPage() {
  return (
    <>
      <PageHeader title="Professor de IA" subtitle="Um modelo de linguagem rodando no seu próprio computador." />
      <StatusMessage kind="info" title="Desconectado">
        <p>A integração com a IA ainda não existe; nenhuma mensagem é enviada.</p>
      </StatusMessage>
      <PlannedNotice stage="Etapas 6 e 7">
        <p>
          O professor usará o Ollama, instalado à parte no notebook. Nenhuma resposta será
          simulada: sem servidor, esta tela apenas informa que está desconectada.
          Modos previstos:
        </p>
        <ul className="plain-list">
          {MODES.map(([name, desc]) => (
            <li key={name}><strong>{name}:</strong> {desc}.</li>
          ))}
        </ul>
      </PlannedNotice>
    </>
  )
}
