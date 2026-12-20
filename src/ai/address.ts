/**
 * Validação do endereço do Ollama.
 *
 * Segurança (seção 5.4 da especificação): o app só conversa com endereços da
 * rede local (o próprio aparelho ou a rede de casa). Endereços públicos da
 * internet são recusados, para não incentivar expor o Ollama na internet.
 */
export const DEFAULT_OLLAMA_URL = 'http://localhost:11434'

export type AddressResult = { ok: true; url: string; isLoopback: boolean } | { ok: false; error: string }

function ipv4(host: string): number[] | null {
  const m = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/)
  if (!m) return null
  const parts = m.slice(1).map(Number)
  return parts.every((n) => n <= 255) ? parts : null
}

function isPrivateIPv4([a, b]: number[]): boolean {
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)
}

export function validateAddress(input: string): AddressResult {
  let text = input.trim()
  if (!text) return { ok: false, error: 'Informe o endereço, por exemplo http://localhost:11434.' }
  if (!/^[a-z]+:\/\//i.test(text)) text = `http://${text}`

  let url: URL
  try {
    url = new URL(text)
  } catch {
    return { ok: false, error: 'Endereço inválido. Use o formato http://192.168.0.10:11434.' }
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    return { ok: false, error: 'O endereço deve começar com http:// ou https://.' }
  }
  if (url.username || url.password) {
    return { ok: false, error: 'Não coloque usuário ou senha no endereço.' }
  }
  if (url.search || url.hash || (url.pathname !== '/' && url.pathname !== '')) {
    return { ok: false, error: 'Informe só o endereço e a porta, sem caminho (ex.: http://192.168.0.10:11434).' }
  }

  const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  const v4 = ipv4(host)
  const isLoopback = host === 'localhost' || host === '::1' || (v4 !== null && v4[0] === 127)
  const isLan =
    (v4 !== null && isPrivateIPv4(v4)) ||
    host.endsWith('.local') ||
    host.endsWith('.lan') ||
    host.endsWith('.home.arpa') ||
    (!host.includes('.') && !host.includes(':') && v4 === null)

  if (!isLoopback && !isLan) {
    return {
      ok: false,
      error:
        'Por segurança, só são aceitos endereços da rede local (localhost, 192.168.x.x, 10.x.x.x, 172.16–31.x.x ou nomes .local). Não exponha o Ollama na internet.',
    }
  }
  return { ok: true, url: url.origin, isLoopback }
}
