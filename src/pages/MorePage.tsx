import { PageHeader } from '../components/PageHeader'
import { Link } from '../components/Link'
import { ROUTES } from '../routes'

/** No celular, reúne as seções que não cabem na barra inferior. */
export function MorePage() {
  return (
    <>
      <PageHeader title="Mais" />
      <ul className="grid">
        {ROUTES.filter((r) => !r.primaryOnMobile).map((r) => (
          <li key={r.id}>
            <Link to={r.path} className="card card-link row">
              <span className="nav-icon" aria-hidden="true">{r.icon}</span>
              <span>{r.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
