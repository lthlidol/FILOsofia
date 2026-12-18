import { DictionaryEntryPage } from '../pages/DictionaryEntryPage'
import { DictionaryPage } from '../pages/DictionaryPage'
import { ExercisePage } from '../pages/ExercisePage'
import { ExercisesPage } from '../pages/ExercisesPage'
import { HomePage } from '../pages/HomePage'
import { LessonPage } from '../pages/LessonPage'
import { LibraryPage } from '../pages/LibraryPage'
import { MorePage } from '../pages/MorePage'
import { NotebookPage } from '../pages/NotebookPage'
import { NotePage } from '../pages/NotePage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ProgressPage } from '../pages/ProgressPage'
import { SettingsPage } from '../pages/SettingsPage'
import { TutorPage } from '../pages/TutorPage'
import { MORE_PATH, ROUTES } from '../routes'

/** Escolhe a página a partir do caminho atual. */
export function CurrentPage({ path }: { path: string }) {
  if (path === MORE_PATH) return <MorePage />
  const lesson = path.match(/^\/biblioteca\/([\w-]+)$/)
  if (lesson) return <LessonPage id={lesson[1]} />
  const exercise = path.match(/^\/exercicios\/([\w-]+)$/)
  if (exercise) return <ExercisePage id={exercise[1]} />
  const note = path.match(/^\/caderno\/([\w-]+)$/)
  if (note) return <NotePage id={note[1]} />
  const entry = path.match(/^\/dicionario\/([\w-]+)$/)
  if (entry) return <DictionaryEntryPage id={entry[1]} />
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
