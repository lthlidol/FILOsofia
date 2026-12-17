import { CurrentPage } from './components/CurrentPage'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Layout } from './components/Layout'
import { usePath } from './router'

export default function App() {
  const path = usePath()
  return (
    <Layout path={path}>
      {/* A chave reinicia a proteção de erro ao trocar de página. */}
      <ErrorBoundary key={path}>
        <CurrentPage path={path} />
      </ErrorBoundary>
    </Layout>
  )
}
