import { describe, expect, it } from 'vitest'
import { DICTIONARY } from '../src/data/dictionary'
import { LESSONS } from '../src/data/library/catalog'
import { hasLessonBody, loadLesson } from '../src/data/library/loadLesson'
import { PHILOSOPHERS } from '../src/data/philosophers'

const lessonIds = new Set(LESSONS.map((l) => l.id))
const entryIds = new Set(DICTIONARY.map((e) => e.id))
const philosopherIds = new Set(PHILOSOPHERS.map((p) => p.id))

describe('catálogo da biblioteca', () => {
  it('ids únicos', () => {
    expect(lessonIds.size).toBe(LESSONS.length)
  })

  it.each(LESSONS.map((l) => [l.id, l]))('%s: metadados completos e ligações válidas', (_id, l) => {
    expect(hasLessonBody(l.id)).toBe(true)
    expect(l.title.length).toBeGreaterThan(5)
    expect(l.summary.length).toBeGreaterThan(40)
    expect(l.areas.length).toBeGreaterThan(0)
    for (const c of l.concepts) expect(entryIds, `conceito ${c}`).toContain(c)
    for (const p of l.philosophers) expect(philosopherIds, `filósofo ${p}`).toContain(p)
    for (const r of l.related) {
      expect(lessonIds, `aula relacionada ${r}`).toContain(r)
      expect(r).not.toBe(l.id)
    }
    // Transparência: nada é marcado como revisado sem revisão humana.
    expect(l.review.status).toBe('rascunho-ia')
  })
})

describe('corpo das aulas', () => {
  it.each(LESSONS.map((l) => [l.id]))('%s: segue o método pedagógico e cita fontes', async (id) => {
    const body = await loadLesson(id)
    expect(body.intro.length).toBeGreaterThan(0) // apresentar
    expect(body.context.length).toBeGreaterThan(0) // contextualizar
    expect(body.examples.length).toBeGreaterThanOrEqual(2) // exemplificar
    expect(body.relations.length).toBeGreaterThanOrEqual(2) // relacionar
    expect(body.questions.length).toBeGreaterThanOrEqual(3) // questionar / argumentar
    for (const q of body.questions) expect(q).toMatch(/\?/)
    expect(body.references.length).toBeGreaterThanOrEqual(3)
    for (const r of body.references) {
      expect(r.author && r.title).toBeTruthy()
      expect(['a-verificar', 'confirmada']).toContain(r.status)
    }
    for (const rel of body.relations) if (rel.lesson) expect(lessonIds).toContain(rel.lesson)
    for (const q of body.quotes) expect(q.source.length).toBeGreaterThan(3)
  })

  it('não associa hedonismo a niilismo como implicação (cuidado conceitual da especificação)', async () => {
    const hed = await loadLesson('hedonismo-epicuro')
    const nii = await loadLesson('niilismo')
    const text = (b: typeof hed) => JSON.stringify(b)
    expect(text(hed)).toMatch(/hedonismo não implica niilismo/i)
    expect(text(nii)).toMatch(/uma não implica a outra/i)
    expect(text(nii)).toMatch(/correlação como causa/i)
  })
})

describe('dicionário', () => {
  it('ids únicos e em ordem alfabética', () => {
    expect(entryIds.size).toBe(DICTIONARY.length)
    const terms = DICTIONARY.map((e) => e.term)
    expect(terms).toEqual([...terms].sort((a, b) => a.localeCompare(b, 'pt-BR')))
  })

  it.each(DICTIONARY.map((e) => [e.id, e]))('%s: campos e ligações válidas', (_id, e) => {
    expect(e.short.length).toBeGreaterThan(20)
    expect(e.long.length).toBeGreaterThan(0)
    expect(e.example.length).toBeGreaterThan(10)
    expect(e.lessons.length).toBeGreaterThan(0)
    for (const r of e.related) expect(entryIds, `relacionado ${r}`).toContain(r)
    for (const l of e.lessons) expect(lessonIds, `aula ${l}`).toContain(l)
    for (const p of e.philosophers) expect(philosopherIds, `filósofo ${p}`).toContain(p)
  })
})

describe('filósofos', () => {
  it('ids únicos e todos usados em alguma aula ou verbete', () => {
    expect(philosopherIds.size).toBe(PHILOSOPHERS.length)
    const used = new Set([...LESSONS.flatMap((l) => l.philosophers), ...DICTIONARY.flatMap((e) => e.philosophers)])
    for (const p of PHILOSOPHERS) expect(used, p.id).toContain(p.id)
  })
})
