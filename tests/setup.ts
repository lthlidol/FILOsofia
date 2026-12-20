import 'fake-indexeddb/auto'
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { IDBFactory } from 'fake-indexeddb'
import { afterEach, beforeEach, vi } from 'vitest'
import { resetAiSettingsCache } from '../src/ai/settings'
import { closeDB } from '../src/database/db'

beforeEach(() => {
  // Cada teste começa com um banco de dados vazio.
  globalThis.indexedDB = new IDBFactory()
  // Nenhum teste acessa a rede: por padrão, o Ollama está "desligado".
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))))
  localStorage.clear()
  resetAiSettingsCache()
})

afterEach(async () => {
  cleanup()
  await closeDB()
  window.location.hash = ''
  vi.unstubAllGlobals()
})
