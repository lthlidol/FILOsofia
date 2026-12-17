/**
 * Lista única das seções do aplicativo.
 * O menu lateral (notebook), a barra inferior (celular) e a página "Mais"
 * são todos gerados a partir desta lista, para não haver links quebrados.
 */
export type RouteId =
  | 'inicio'
  | 'biblioteca'
  | 'exercicios'
  | 'professor'
  | 'dicionario'
  | 'caderno'
  | 'progresso'
  | 'configuracoes'

export interface AppRoute {
  id: RouteId
  path: string
  label: string
  /** Símbolo curto usado como ícone (texto, sem imagens externas). */
  icon: string
  /** Aparece na barra inferior do celular; os demais ficam em "Mais". */
  primaryOnMobile: boolean
}

export const ROUTES: AppRoute[] = [
  { id: 'inicio', path: '/', label: 'Início', icon: '⌂', primaryOnMobile: true },
  { id: 'biblioteca', path: '/biblioteca', label: 'Biblioteca', icon: '❦', primaryOnMobile: true },
  { id: 'exercicios', path: '/exercicios', label: 'Exercícios', icon: '✎', primaryOnMobile: true },
  { id: 'professor', path: '/professor', label: 'Professor de IA', icon: '◈', primaryOnMobile: true },
  { id: 'dicionario', path: '/dicionario', label: 'Dicionário', icon: 'Aa', primaryOnMobile: false },
  { id: 'caderno', path: '/caderno', label: 'Caderno', icon: '▤', primaryOnMobile: false },
  { id: 'progresso', path: '/progresso', label: 'Progresso', icon: '↗', primaryOnMobile: false },
  { id: 'configuracoes', path: '/configuracoes', label: 'Configurações', icon: '⚙', primaryOnMobile: false },
]

export const MORE_PATH = '/mais'
