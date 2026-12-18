import type { ExerciseKind } from '../../types/content'

export const KIND_LABEL: Record<ExerciseKind, string> = {
  'dilema-moral': 'Dilema moral',
  'analise-comportamento': 'Análise de comportamento',
  'confronto-correntes': 'Confronto entre correntes',
  'construcao-argumentativa': 'Construção argumentativa',
  'interpretacao-cotidiana': 'Interpretação de situação cotidiana',
  'premissas-consequencias': 'Premissas e consequências',
}

/**
 * Critérios de autoavaliação (seção 4.1 da especificação).
 * Avaliam a qualidade do raciocínio, nunca a posição defendida.
 */
export const SELF_CHECK = [
  { id: 'tese', label: 'Minha tese está clara: dá para resumi-la em uma frase.' },
  { id: 'coerencia', label: 'Minhas afirmações não se contradizem.' },
  { id: 'justificativa', label: 'Apresentei razões para a tese, e não apenas a repeti com outras palavras.' },
  { id: 'objecao', label: 'Considerei a objeção mais forte que encontrei, e não uma versão fraca dela.' },
  { id: 'conceitos', label: 'Usei os conceitos no sentido correto (consultei a aula ou o dicionário se tive dúvida).' },
  { id: 'opiniao', label: 'Diferenciei o que é minha preferência pessoal do que é argumento.' },
  { id: 'descricao', label: 'Separei a descrição da situação da avaliação moral sobre ela.' },
] as const

/** Partes comuns a quase todos os exercícios. */
export const THESIS = (label = 'Sua tese') => ({
  id: 'tese',
  label,
  hint: 'Em uma ou duas frases: qual é a sua posição?',
  minWords: 8,
})

export const JUSTIFICATION = {
  id: 'justificativa',
  label: 'Justificativa',
  hint: 'Por que você sustenta essa posição? Apresente razões e, se possível, use os conceitos da aula.',
  minWords: 40,
}

export const OBJECTION = {
  id: 'objecao',
  label: 'Uma objeção à sua posição',
  hint: 'Como alguém que discorda de você argumentaria? Formule a objeção mais forte que conseguir.',
  minWords: 20,
}

export const REPLY = {
  id: 'resposta',
  label: 'Sua resposta à objeção',
  hint: 'A objeção obriga você a mudar, limitar ou reforçar a tese? Explique.',
  minWords: 20,
}
