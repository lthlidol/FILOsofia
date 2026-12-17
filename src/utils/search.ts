/** Remove acentos e diferenças de maiúsculas: "Ética" e "etica" ficam iguais. */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

/**
 * Verdadeiro se todas as palavras da busca aparecem em algum dos textos.
 * Ex.: "prazer epicuro" encontra a aula que contém as duas palavras.
 */
export function matches(query: string, fields: string[]): boolean {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  if (words.length === 0) return true
  const haystack = normalize(fields.join(' '))
  return words.every((w) => haystack.includes(w))
}
