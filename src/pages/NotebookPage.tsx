import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'

export function NotebookPage() {
  return (
    <>
      <PageHeader title="Caderno" subtitle="Anotações pessoais, guardadas apenas neste aparelho." />
      <PlannedNotice stage="Etapa 5">
        <p>Criar, editar e excluir anotações depende do banco de dados local (IndexedDB).</p>
      </PlannedNotice>
    </>
  )
}
