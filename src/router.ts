import { useEffect, useState } from 'react'

/**
 * Roteador mínimo baseado no "hash" da URL (ex.: index.html#/biblioteca).
 *
 * Por que não usar uma biblioteca de rotas? O hash funciona igual no navegador,
 * no PWA offline e dentro do APK (Capacitor), sem configurar servidor, e evita
 * mais uma dependência. Se o app crescer muito, dá para trocar depois.
 */

export function normalizePath(hash: string): string {
  const raw = hash.replace(/^#/, '')
  if (raw === '' || raw === '/') return '/'
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`
  // Remove barra final e parâmetros de busca (ainda não usados).
  return withSlash.split('?')[0].replace(/\/+$/, '') || '/'
}

export function currentPath(): string {
  return normalizePath(window.location.hash)
}

export function navigate(path: string): void {
  window.location.hash = path
}

export function usePath(): string {
  const [path, setPath] = useState(currentPath)
  useEffect(() => {
    const onChange = () => setPath(currentPath())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return path
}
