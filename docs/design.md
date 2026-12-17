# Design e acessibilidade (Etapa 2)

## Cores

Definidas como variáveis em `src/styles/global.css`. O teste
`tests/contrast.test.ts` lê esse arquivo e calcula o contraste de cada par
(regra WCAG 2.1 AA: texto ≥ 4,5:1; contorno de controles ≥ 3:1).

| Variável | Cor | Uso | Contraste sobre a superfície `#1D1D1D` |
|---|---|---|---|
| `--bg` | `#121212` | fundo | — |
| `--surface` | `#1D1D1D` | cartões, menus | — |
| `--text` | `#F2EFE8` | texto principal | 14,7:1 |
| `--text-muted` | `#AAA69D` | texto secundário | 6,9:1 |
| `--accent` | `#C5A46D` | destaque dourado, links | 7,2:1 |
| `--divider` | `#333333` | divisórias (decorativas) | — |
| `--danger` | `#E08A7E` | erros, exclusão | 6,5:1 |
| `--success` | `#9CC59A` | confirmações | 8,7:1 |
| `--control-border` | `#767676` | borda de campos | ≥ 3:1 |

As seis primeiras são as da especificação. As três últimas foram
acrescentadas para os estados de erro e sucesso e para os campos de texto.

## Tipografia

| Uso | Fonte | Peso | Arquivo |
|---|---|---|---|
| Títulos | Playfair Display | 600 | ~23 kB |
| Interface e leitura | Inter | 400 e 600 | ~24 kB cada |

- Os arquivos ficam dentro do app, vindos dos pacotes `@fontsource`, com
  licença SIL Open Font License 1.1. Não há download da internet.
- Só entram o subconjunto latino e o formato `woff2`, cerca de 71 kB no total.
- Se uma fonte não carregar, o app usa Georgia ou as fontes do sistema.
- A Lora (para citações) fica para quando houver citações (Etapa 3), se fizer falta.

## Componentes reutilizáveis (`src/components/`)

| Componente | Para quê |
|---|---|
| `Button` | botão com variantes `primary`, `secondary` e `danger`, e estado "Aguarde…" |
| `StatusMessage` | estados de carregamento, erro, vazio, sucesso e informação |
| `TextField` | campo de texto (uma linha ou várias) com rótulo, dica e erro |
| `ErrorBoundary` | se uma tela falhar, mostra mensagem e "Tentar novamente" |
| `PlannedNotice` | aviso "Em construção" das seções ainda não feitas |
| `PageHeader` | título da página, que também atualiza o título da aba |
| `Layout` | menu lateral (≥ 768 px) ou barra inferior (celular) |

## Acessibilidade

- Foco visível (contorno dourado) em todos os elementos interativos.
- Link "Pular para o conteúdo" para quem usa teclado.
- Ao trocar de página, o foco vai para o conteúdo e a tela volta ao topo.
- Áreas de toque com pelo menos 44 px de altura.
- Respeito à preferência do sistema por reduzir movimento.
- Respeito às áreas seguras do celular (entalhe e barra de gestos).
- Testes automáticos com axe-core em todas as páginas (`tests/a11y.test.tsx`).

## Verificação de responsividade (2026-12-17)

Feita no Chromium, em 9 páginas e 7 larguras: 320, 360, 412, 768, 1024,
1366 e 1920 px. Resultado:
- nenhuma rolagem horizontal;
- nenhum erro no console;
- nenhuma violação do axe nas regras WCAG 2.1 AA e de boas práticas, com o
  contraste medido nas cores reais;
- o texto nunca passa de 736 px de largura, para a leitura ficar confortável.

Limitação: o teste foi feito num navegador simulando cada largura, não em
aparelhos físicos.
