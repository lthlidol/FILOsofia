import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'

export function DictionaryPage() {
  return (
    <>
      <PageHeader title="Dicionário" subtitle="Termos filosóficos com definição, exemplo e conceitos relacionados." />
      <PlannedNotice stage="Etapa 3">
        <p>A busca será adicionada junto com os primeiros verbetes revisados.</p>
      </PlannedNotice>
    </>
  )
}
