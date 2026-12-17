# Changelog

Todas as mudanças relevantes do projeto. Formato baseado em
[Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [0.3.0] — 2026-12-17

### Adicionado
- Etapa 3: biblioteca com 6 aulas iniciais:
  - Sócrates e o método de perguntar;
  - hedonismo e Epicuro;
  - estoicismo;
  - utilitarismo;
  - niilismo;
  - existencialismo e absurdo.
- Cada aula traz introdução, aprofundamento, contexto histórico, exemplos,
  citações com fonte, relações, conceitos-chave, filósofos, perguntas para refletir
  e referências.
- O texto de cada aula é carregado só quando ela é aberta (um arquivo por aula, cerca de 6 kB).
- Busca sem acentos e filtros por período e por área na biblioteca, com estado
  vazio e botão para limpar.
- Dicionário com 18 termos: busca e página de verbete com explicação, exemplo,
  relacionados, autores e "onde estudar".
- Questão do dia na tela inicial, tirada das aulas locais, sem internet.
- Aviso "Rascunho: revisão humana pendente" em aulas e verbetes. Toda referência
  está marcada "a conferir".
- `docs/conteudo.md`: organização do conteúdo e roteiro de revisão.
- Testes de integridade do conteúdo, da busca, da biblioteca, do dicionário e da
  questão do dia, além do axe nas telas novas. Total: 112 testes.

## [0.2.0] — 2026-12-17

### Adicionado
- Etapa 2: fontes Playfair Display (títulos) e Inter (texto) guardadas no app,
  só em `woff2` e só no subconjunto latino (~71 kB).
- Componentes reutilizáveis: `Button`, `StatusMessage` (carregando, erro, vazio,
  sucesso), `TextField` e `ErrorBoundary` (uma tela com erro não derruba o app).
- Ao trocar de página, o foco vai para o conteúdo e a tela volta ao topo.
- Respeito às áreas seguras do celular (entalhe e barra de gestos).
- Testes de contraste das cores (WCAG AA), de acessibilidade com axe-core em
  todas as páginas e dos novos componentes. Total: 57 testes.
- `docs/design.md` com cores, fontes, componentes e resultados da verificação
  em 7 larguras de tela.

### Alterado
- Estado "Desconectado" do Professor de IA passa a usar `StatusMessage`.
- Borda dos campos de texto com contraste mínimo de 3:1.

## [0.1.0] — 2026-12-17

### Adicionado
- Etapa 0: relatório de ambiente, plano e riscos (`docs/etapa-0-relatorio.md`).
- Etapa 1: projeto Vite + React + TypeScript.
- Navegação com as 8 seções da especificação, mais a página "Mais" (celular)
  e "Página não encontrada".
- Layout responsivo: menu lateral no notebook (≥ 768 px) e barra inferior no celular.
- Paleta "dark academia" da especificação, foco visível no teclado, link
  "Pular para o conteúdo" e respeito à redução de movimento.
- Avisos "Em construção" em todas as seções ainda não implementadas.
- 21 testes automáticos (rotas, navegação, links internos, estado do professor de IA).
- README e CHANGELOG.
- Verificação automática no GitHub Actions (lint, testes e build).
