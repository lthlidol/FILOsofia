import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'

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
      <p className="status-line">
        <span className="status-dot off" aria-hidden="true" /> Desconectado — a integração ainda não existe.
      </p>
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
