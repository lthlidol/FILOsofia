import type { Philosopher } from '../types/content'

/**
 * Filósofos citados nas aulas. Datas antigas são aproximadas ("c." = cerca de).
 * Conteúdo em rascunho: conferir datas em obra de referência na revisão humana.
 */
export const PHILOSOPHERS: Philosopher[] = [
  { id: 'socrates', name: 'Sócrates', dates: 'c. 470–399 a.C.', note: 'Ateniense; não deixou obra escrita. Conhecido sobretudo pelos diálogos de Platão.' },
  { id: 'platao', name: 'Platão', dates: 'c. 428–348 a.C.', note: 'Discípulo de Sócrates, autor dos diálogos e fundador da Academia.' },
  { id: 'aristoteles', name: 'Aristóteles', dates: '384–322 a.C.', note: 'Aluno de Platão; fundou o Liceu. Autor da Ética a Nicômaco.' },
  { id: 'aristipo', name: 'Aristipo de Cirene', dates: 'c. 435–356 a.C.', note: 'Associado à fundação da escola cirenaica, de orientação hedonista.' },
  { id: 'epicuro', name: 'Epicuro', dates: '341–270 a.C.', note: 'Fundou em Atenas a escola conhecida como "o Jardim".' },
  { id: 'lucrecio', name: 'Lucrécio', dates: 'c. 99–55 a.C.', note: 'Poeta romano; expôs o epicurismo em Da natureza das coisas.' },
  { id: 'zenao', name: 'Zenão de Cítio', dates: 'c. 334–262 a.C.', note: 'Fundador do estoicismo, em Atenas.' },
  { id: 'crisipo', name: 'Crisipo de Solos', dates: 'c. 279–206 a.C.', note: 'Principal sistematizador do estoicismo antigo; obra quase toda perdida.' },
  { id: 'seneca', name: 'Sêneca', dates: 'c. 4 a.C.–65 d.C.', note: 'Estoico romano, escritor e conselheiro de Nero.' },
  { id: 'epicteto', name: 'Epicteto', dates: 'c. 50–135', note: 'Estoico, nascido escravo. Seus ensinamentos foram registrados por Arriano.' },
  { id: 'marco-aurelio', name: 'Marco Aurélio', dates: '121–180', note: 'Imperador romano; escreveu as Meditações.' },
  { id: 'bentham', name: 'Jeremy Bentham', dates: '1748–1832', note: 'Filósofo e reformador inglês; formulou o princípio da utilidade.' },
  { id: 'mill', name: 'John Stuart Mill', dates: '1806–1873', note: 'Filósofo inglês; autor de O utilitarismo e Sobre a liberdade.' },
  { id: 'jacobi', name: 'Friedrich Heinrich Jacobi', dates: '1743–1819', note: 'Filósofo alemão; usou "niilismo" na carta a Fichte (1799).' },
  { id: 'kierkegaard', name: 'Søren Kierkegaard', dates: '1813–1855', note: 'Filósofo dinamarquês; considerado precursor do existencialismo.' },
  { id: 'turgueniev', name: 'Ivan Turguêniev', dates: '1818–1883', note: 'Romancista russo; popularizou o termo "niilista" em Pais e filhos.' },
  { id: 'nietzsche', name: 'Friedrich Nietzsche', dates: '1844–1900', note: 'Filósofo alemão; analisou o niilismo como processo histórico.' },
  { id: 'heidegger', name: 'Martin Heidegger', dates: '1889–1976', note: 'Filósofo alemão; recusou ser classificado como existencialista.' },
  { id: 'sartre', name: 'Jean-Paul Sartre', dates: '1905–1980', note: 'Filósofo e escritor francês; principal nome do existencialismo.' },
  { id: 'beauvoir', name: 'Simone de Beauvoir', dates: '1908–1986', note: 'Filósofa e escritora francesa; autora de O segundo sexo.' },
  { id: 'camus', name: 'Albert Camus', dates: '1913–1960', note: 'Escritor franco-argelino; pensou o absurdo. Recusava o rótulo de existencialista.' },
  { id: 'rawls', name: 'John Rawls', dates: '1921–2002', note: 'Filósofo político estadunidense; autor de Uma teoria da justiça.' },
  { id: 'mackie', name: 'J. L. Mackie', dates: '1917–1981', note: 'Filósofo australiano; defendeu a "teoria do erro" sobre a moral.' },
  { id: 'nozick', name: 'Robert Nozick', dates: '1938–2002', note: 'Filósofo estadunidense; propôs o experimento da "máquina de experiências".' },
  { id: 'singer', name: 'Peter Singer', dates: 'n. 1946', note: 'Filósofo australiano; utilitarista contemporâneo.' },
]

export function getPhilosopher(id: string): Philosopher | undefined {
  return PHILOSOPHERS.find((p) => p.id === id)
}
