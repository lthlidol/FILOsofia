import { PageHeader } from '../components/PageHeader'
import { Link } from '../components/Link'

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="Página não encontrada" />
      <p>Este endereço não existe no aplicativo.</p>
      <p><Link to="/">Voltar ao início</Link></p>
    </>
  )
}
