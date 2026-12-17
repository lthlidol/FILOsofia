import type { LessonMeta } from '../../types/content'

/**
 * Catálogo da biblioteca: dados leves de todas as aulas.
 * O texto completo de cada aula fica em ./lessons/<id>.ts e só é
 * carregado quando a aula é aberta.
 *
 * Todas as aulas estão em "rascunho-ia": foram escritas com auxílio de IA e
 * ainda precisam de revisão humana e conferência das referências.
 */
const DRAFT = { status: 'rascunho-ia', date: '2026-12-17' } as const

export const LESSONS: LessonMeta[] = [
  {
    id: 'socrates-metodo',
    title: 'Sócrates e o método de perguntar',
    summary:
      'Como o exame por perguntas expõe contradições nas nossas crenças e por que reconhecer a própria ignorância é um ponto de partida do filosofar.',
    period: 'antiga',
    areas: ['epistemologia', 'etica'],
    level: 'introdutorio',
    philosophers: ['socrates', 'platao'],
    concepts: ['elenchos', 'aporia', 'maieutica', 'argumento', 'premissa'],
    related: ['estoicismo'],
    review: DRAFT,
  },
  {
    id: 'hedonismo-epicuro',
    title: 'Hedonismo e Epicuro: prazer, dor e tranquilidade',
    summary:
      'O que é hedonismo, como Epicuro o entendeu e por que "buscar o prazer" não significa necessariamente buscar excessos — nem leva necessariamente ao niilismo.',
    period: 'antiga',
    areas: ['etica'],
    level: 'introdutorio',
    philosophers: ['epicuro', 'aristipo', 'lucrecio', 'nozick'],
    concepts: ['hedonismo', 'ataraxia', 'niilismo'],
    related: ['estoicismo', 'utilitarismo', 'niilismo'],
    review: DRAFT,
  },
  {
    id: 'estoicismo',
    title: 'Estoicismo: o que depende de nós',
    summary:
      'A ética estoica da virtude, a distinção entre o que está e o que não está sob nosso controle e por que ela não equivale a reprimir emoções.',
    period: 'antiga',
    areas: ['etica'],
    level: 'introdutorio',
    philosophers: ['zenao', 'crisipo', 'seneca', 'epicteto', 'marco-aurelio'],
    concepts: ['dicotomia-do-controle', 'virtude', 'apatheia', 'eudaimonia'],
    related: ['hedonismo-epicuro', 'socrates-metodo', 'existencialismo'],
    review: DRAFT,
  },
  {
    id: 'utilitarismo',
    title: 'Utilitarismo: julgar ações pelas consequências',
    summary:
      'A ideia de que a ação correta é a que produz o maior bem-estar total, suas versões clássicas e as principais objeções.',
    period: 'moderna',
    areas: ['etica', 'politica'],
    level: 'intermediario',
    philosophers: ['bentham', 'mill', 'singer', 'rawls'],
    concepts: ['utilitarismo', 'consequencialismo', 'hedonismo'],
    related: ['hedonismo-epicuro'],
    review: DRAFT,
  },
  {
    id: 'niilismo',
    title: 'Niilismo: o que significa dizer que nada tem valor?',
    summary:
      'Os diferentes sentidos de niilismo, o diagnóstico de Nietzsche e as distinções entre ausência de sentido, ausência de valores e comportamento.',
    period: 'contemporanea',
    areas: ['etica', 'metafisica'],
    level: 'intermediario',
    philosophers: ['jacobi', 'turgueniev', 'nietzsche', 'mackie'],
    concepts: ['niilismo', 'relativismo-moral', 'hedonismo', 'existencialismo', 'absurdo'],
    related: ['hedonismo-epicuro', 'existencialismo'],
    review: DRAFT,
  },
  {
    id: 'existencialismo',
    title: 'Existencialismo e absurdo: liberdade, responsabilidade e sentido',
    summary:
      'Como Sartre relaciona liberdade e responsabilidade, por que Camus fala em absurdo e por que essas posições não se confundem com o niilismo.',
    period: 'contemporanea',
    areas: ['etica', 'metafisica'],
    level: 'introdutorio',
    philosophers: ['kierkegaard', 'heidegger', 'sartre', 'beauvoir', 'camus'],
    concepts: ['existencialismo', 'ma-fe', 'absurdo', 'niilismo'],
    related: ['niilismo', 'estoicismo'],
    review: DRAFT,
  },
]

export function getLessonMeta(id: string): LessonMeta | undefined {
  return LESSONS.find((l) => l.id === id)
}
