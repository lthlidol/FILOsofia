import 'fake-indexeddb/auto'
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { IDBFactory } from 'fake-indexeddb'
import { afterEach, beforeEach } from 'vitest'
import { closeDB } from '../src/database/db'

beforeEach(() => {
  // Cada teste começa com um banco de dados vazio.
  globalThis.indexedDB = new IDBFactory()
})

afterEach(async () => {
  cleanup()
  await closeDB()
  window.location.hash = ''
})
