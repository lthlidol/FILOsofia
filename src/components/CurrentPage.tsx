import { DictionaryPage } from '../pages/DictionaryPage'
import { ExercisesPage } from '../pages/ExercisesPage'
import { HomePage } from '../pages/HomePage'
import { LibraryPage } from '../pages/LibraryPage'
import { MorePage } from '../pages/MorePage'
import { NotebookPage } from '../pages/NotebookPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ProgressPage } from '../pages/ProgressPage'
import { SettingsPage } from '../pages/SettingsPage'
import { TutorPage } from '../pages/TutorPage'
import { MORE_PATH, ROUTES } from '../routes'

/** Escolhe a página a partir do caminho atual. */
export function CurrentPage({ path }: { path: string }) {
  if (path === MORE_PATH) return <MorePage />
  switch (ROUTES.find((r) => r.path === path)?.id) {
    case 'inicio':
      return <HomePage />
    case 'biblioteca':
      return <LibraryPage />
    case 'exercicios':
      return <ExercisesPage />
    case 'professor':
      return <TutorPage />
    case 'dicionario':
      return <DictionaryPage />
    case 'caderno':
      return <NotebookPage />
    case 'progresso':
      return <ProgressPage />
    case 'configuracoes':
      return <SettingsPage />
    default:
      return <NotFoundPage />
  }
}
