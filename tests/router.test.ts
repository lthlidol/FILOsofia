import { describe, expect, it } from 'vitest'
import { normalizePath } from '../src/router'

describe('normalizePath', () => {
  it.each([
    ['', '/'],
    ['#', '/'],
    ['#/', '/'],
    ['#/biblioteca', '/biblioteca'],
    ['#biblioteca', '/biblioteca'],
    ['#/biblioteca/', '/biblioteca'],
    ['#/caderno?x=1', '/caderno'],
  ])('%s -> %s', (hash, expected) => {
    expect(normalizePath(hash)).toBe(expected)
  })
})
