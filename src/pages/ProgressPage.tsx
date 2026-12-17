import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'

export function ProgressPage() {
  return (
    <>
      <PageHeader title="Progresso" subtitle="Aulas iniciadas e concluídas, exercícios e histórico." />
      <PlannedNotice stage="Etapa 5">
        <p>
          O progresso será simples e compreensível. Não haverá pontuação que pretenda
          medir inteligência ou valor intelectual.
        </p>
      </PlannedNotice>
    </>
  )
}
