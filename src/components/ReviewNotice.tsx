import type { ReviewInfo } from '../types/content'
import { StatusMessage } from './StatusMessage'

/** Aviso de transparência: identifica conteúdo escrito com IA e ainda não revisado. */
export function ReviewNotice({ review }: { review: ReviewInfo }) {
  if (review.status === 'revisada') return null
  return (
    <StatusMessage kind="info" title="Rascunho: revisão humana pendente">
      <p>
        Texto escrito com auxílio de IA em {formatDate(review.date)}. Referências marcadas
        "a conferir" ainda não foram verificadas em uma edição específica. Use como ponto de
        partida e confira nas fontes.
      </p>
    </StatusMessage>
  )
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}
