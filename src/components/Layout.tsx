import { useEffect, useRef, type ReactNode } from 'react'
import { Link } from './Link'
import { MORE_PATH, ROUTES } from '../routes'

interface LayoutProps {
  path: string
  children: ReactNode
}

function isActive(routePath: string, current: string): boolean {
  if (routePath === '/') return current === '/'
  return current === routePath || current.startsWith(`${routePath}/`)
}

export function Layout({ path, children }: LayoutProps) {
  const mobileItems = ROUTES.filter((r) => r.primaryOnMobile)
  const secondaryActive = ROUTES.some((r) => !r.primaryOnMobile && isActive(r.path, path))
  const moreActive = path === MORE_PATH || secondaryActive

  // Ao trocar de página: volta ao topo e leva o foco ao conteúdo, para que
  // teclado e leitores de tela comecem pela página nova (não na primeira carga).
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    window.scrollTo(0, 0)
    mainRef.current?.focus()
  }, [path])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo" onClick={(e) => {
        e.preventDefault()
        document.getElementById('conteudo')?.focus()
      }}>
        Pular para o conteúdo
      </a>

      {/* Menu lateral: visível em telas largas (notebook/tablet). */}
      <aside className="sidebar" aria-label="Menu principal">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">Φ</span>
          <span className="brand-name">Filosofia</span>
        </div>
        <nav>
          <ul className="sidebar-list">
            {ROUTES.map((r) => (
              <li key={r.id}>
                <Link
                  to={r.path}
                  className="nav-link"
                  aria-current={isActive(r.path, path) ? 'page' : undefined}
                >
                  <span className="nav-icon" aria-hidden="true">{r.icon}</span>
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main id="conteudo" ref={mainRef} className="content" tabIndex={-1}>
        {children}
      </main>

      {/* Barra inferior: visível só em telas estreitas (celular). */}
      <nav className="bottom-nav" aria-label="Navegação rápida">
        {mobileItems.map((r) => (
          <Link
            key={r.id}
            to={r.path}
            className="bottom-link"
            aria-current={isActive(r.path, path) ? 'page' : undefined}
          >
            <span className="nav-icon" aria-hidden="true">{r.icon}</span>
            <span className="bottom-label">{r.id === 'professor' ? 'Professor' : r.label}</span>
          </Link>
        ))}
        <Link to={MORE_PATH} className="bottom-link" aria-current={moreActive ? 'page' : undefined}>
          <span className="nav-icon" aria-hidden="true">⋯</span>
          <span className="bottom-label">Mais</span>
        </Link>
      </nav>
    </div>
  )
}
