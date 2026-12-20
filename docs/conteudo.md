# Conteúdo filosófico: organização e revisão

## Onde fica

| Arquivo | O que contém |
|---|---|
| `src/data/library/catalog.ts` | lista das aulas (título, resumo, período, áreas, nível, ligações) |
| `src/data/library/lessons/<id>.ts` | texto completo de cada aula |
| `src/data/dictionary.ts` | verbetes do dicionário |
| `src/data/philosophers.ts` | filósofos citados (nome, datas, nota) |
| `src/data/exercises/catalog.ts` | exercícios (situação, partes, perspectivas, armadilhas) |
| `src/data/exercises/criteria.ts` | tipos de exercício e critérios de autoavaliação |
| `src/data/taxonomy.ts` | nomes dos períodos e áreas |
| `src/types/content.ts` | formato de cada tipo de conteúdo |

O texto de cada aula só é carregado quando ela é aberta. No build, cada aula
vira um arquivo próprio de cerca de 6 kB.

## Estrutura de uma aula

Segue o método pedagógico da especificação (seção 4):

1. **Apresentar**: introdução.
2. **Contextualizar**: contexto histórico.
3. **Exemplificar**: exemplos do cotidiano.
4. **Relacionar**: relações com outras ideias, conceitos-chave e filósofos.
5. **Questionar e argumentar**: "Para refletir", com perguntas que pedem
   posição, justificativa e objeção.
6. **Revisar**: retorno dos exercícios (estrutura, autoavaliação e perspectivas). A análise de conteúdo virá com o professor de IA (Etapa 6).

O aprofundamento fica entre a introdução e o contexto. Citações curtas aparecem
separadas do texto, sempre com autor e obra. As referências ficam no fim.

## Situação atual: rascunho

As 6 aulas, os 18 verbetes e os dados dos filósofos foram **escritos com auxílio
de IA em 17/12/2026** e **ainda não foram revisados por uma pessoa**.
O app mostra isso em cada aula e em cada verbete.

- Autores, obras e datas citados são amplamente conhecidos. Mesmo assim, este
  ambiente de desenvolvimento não tinha acesso às fontes para conferi-los.
- Por isso, **toda referência está marcada "a conferir"** (`status: 'a-verificar'`).
  Nenhuma edição ou tradução específica foi indicada.
- As localizações (parágrafos, capítulos, números de página de Stephanus) são
  aproximadas e devem ser conferidas.

## Como revisar uma aula (roteiro)

1. Ler a aula no app e anotar dúvidas.
2. Conferir em uma edição confiável:
   - datas e atribuições;
   - cada citação, palavra por palavra, e a sua localização;
   - se as paráfrases são fiéis ao texto.
3. Em cada referência conferida:
   - trocar `status: 'a-verificar'` por `status: 'confirmada'`;
   - escrever a edição usada em `detail`, por exemplo:
     `detail: 'trad. Fulano, Editora X, 2010, p. 45'`.
4. Quando toda a aula estiver revisada, trocar no `catalog.ts`
   `review: DRAFT` por `review: { status: 'revisada', date: 'AAAA-MM-DD' }`.
   O aviso de rascunho some.
5. Rodar `npm test`. O teste de conteúdo hoje exige que todas as aulas estejam em
   rascunho, para que nenhuma apareça como revisada por engano. Ao revisar a
   primeira, ajuste essa regra em `tests/content.test.ts`.

## Testes automáticos do conteúdo (`tests/content.test.ts`)

- todo conceito, filósofo e aula citados existem (não há links quebrados);
- cada aula tem introdução, contexto, pelo menos 2 exemplos, 2 relações,
  3 perguntas e 3 referências;
- toda referência tem a sua situação marcada e toda citação tem fonte;
- as aulas de hedonismo e de niilismo afirmam explicitamente que um não implica o
  outro, conforme o cuidado conceitual exigido pela especificação.

## Exercícios

Cada exercício tem:
- uma situação fictícia;
- partes a responder: sempre tese, objeção e resposta à objeção, além de
  perguntas próprias do tema;
- perspectivas para comparar, mostradas só depois que a resposta é concluída,
  para não entregar uma resposta pronta;
- armadilhas conceituais do tema.

O **retorno automático** só verifica a estrutura: partes preenchidas, tamanho
mínimo sugerido e menção aos conceitos. Ele **não avalia a qualidade das
ideias** nem a posição defendida, e a tela diz isso claramente.
A autoavaliação usa os critérios da seção 4.1 da especificação.

Os 6 exercícios estão em rascunho (IA, 17/12/2026) e cobrem os 6 focos da
especificação:

| Exercício | Foco |
|---|---|
| Prazer imediato e responsabilidade | análise de comportamento (exemplo da especificação) |
| O que depende de mim? | confronto entre correntes (estoicismo × Camus) |
| A verba da saúde | dilema moral (utilitarismo) |
| Premissas escondidas | construção argumentativa (Sócrates) |
| "Eu sou assim mesmo" | interpretação de situação cotidiana (má-fé) |
| "Se não há valores objetivos…" | premissas e consequências (niilismo × relativismo) |

## Como acrescentar uma aula

1. Criar `src/data/library/lessons/<novo-id>.ts`, copiando a estrutura de uma aula existente.
2. Acrescentar a entrada em `LESSONS`, no `catalog.ts`, com o mesmo `id`.
3. Se usar conceitos ou filósofos novos, acrescentá-los em `dictionary.ts` e
   `philosophers.ts`.
4. Rodar `npm test`: ele aponta ligações quebradas e campos faltando.

Prefira poucas aulas bem revisadas a muitas superficiais (seção 11 da especificação).
