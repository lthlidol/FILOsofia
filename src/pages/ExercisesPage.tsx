import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'

export function ExercisesPage() {
  return (
    <>
      <PageHeader title="Exercícios" subtitle="Dilemas, análise de situações e construção de argumentos." />
      <PlannedNotice stage="Etapa 4">
        <p>
          Os exercícios pedirão uma tese, justificativas e a consideração de pelo menos
          uma objeção. A avaliação olha a qualidade do raciocínio, nunca a posição defendida.
        </p>
      </PlannedNotice>
    </>
  )
}
