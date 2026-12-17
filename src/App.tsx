import { CurrentPage } from './components/CurrentPage'
import { Layout } from './components/Layout'
import { usePath } from './router'

export default function App() {
  const path = usePath()
  return (
    <Layout path={path}>
      <CurrentPage key={path} path={path} />
    </Layout>
  )
}
