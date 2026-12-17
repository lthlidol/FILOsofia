import { PageHeader } from '../components/PageHeader'
import { PlannedNotice } from '../components/PlannedNotice'
import { Link } from '../components/Link'

const SHORTCUTS = [
  { to: '/biblioteca', title: 'Biblioteca', text: 'Aulas por período e por área da filosofia.' },
  { to: '/exercicios', title: 'Exercícios', text: 'Questões reflexivas que pedem justificativa.' },
  { to: '/caderno', title: 'Caderno', text: 'Suas anotações pessoais, guardadas no aparelho.' },
  { to: '/professor', title: 'Professor de IA', text: 'Conversa com um modelo local (opcional).' },
]

export function HomePage() {
  return (
    <>
      <PageHeader
        title="Início"
        subtitle="Explicar, contextualizar, relacionar, questionar e argumentar."
      />

      <nav aria-label="Atalhos">
        <ul className="grid shortcuts">
          {SHORTCUTS.map((s) => (
            <li key={s.to}>
              <Link to={s.to} className="card card-link">
                <h2 className="card-title">{s.title}</h2>
                <p className="muted">{s.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <PlannedNotice stage="Etapas 3 a 5">
        <p>
          "Continuar de onde parou", a última aula acessada, o progresso e a questão
          reflexiva do dia aparecem aqui quando a biblioteca, os exercícios e o banco
          de dados local estiverem prontos.
        </p>
      </PlannedNotice>
    </>
  )
}
