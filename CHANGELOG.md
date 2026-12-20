# Changelog

Todas as mudanças relevantes do projeto. Formato baseado em
[Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

### Adicionado
- Pacote para usar o app **sem Node.js**: `npm run empacotar` gera
  `release/filosofia-vX.Y.Z.zip`. O pacote contém o app pronto e o script
  `abrir-filosofia.sh`, que serve o app só em `127.0.0.1:8765` usando o Python 3.
- Automação "Release" (GitHub Actions): testa, gera o `.zip` e o coloca na
  página Releases. Roda sozinha quando um release é publicado pelo GitHub, ou
  pelo *Run workflow*. Nesse caso, ela cria uma versão nova ou anexa o `.zip`
  a um release que já existe.

## [0.6.1] — 2026-12-20

### Adicionado
- Modelo escolhido para o notebook: **`llama3.2:3b`** (2,0 GB, Llama 3.2
  Community License).
- Foram comparados 5 modelos com o teste pedagógico. Os outros 4 inventaram
  citações ou fatos históricos, ou confundiram hedonismo com niilismo.
- O comparativo está em `docs/ia-local.md` e as respostas completas em
  `docs/testes-ia/2026-12-20/`.
- A velocidade foi medida com o Ollama restrito à versão para processadores
  Sandy Bridge e a 2 núcleos, para se aproximar do notebook.

### Alterado
- O app pede ao Ollama para manter o modelo carregado por 30 minutos
  (`keep_alive`) e limita a memória da conversa a 4096 tokens (`num_ctx`).

## [0.6.0] — 2026-12-20

### Adicionado
- Etapa 6, parte 1: professor de IA ligado ao Ollama local, sem bibliotecas novas.
  - A conversa recebe a resposta aos poucos (streaming), tem botão "Parar
    resposta" e tempo limite quando o modelo trava.
  - 5 modos: Professor, Socrático, Debatedor, Contextualizador histórico e
    Avaliador de argumentos. Também é possível escolher resposta curta ou
    aprofundada.
  - A instrução-base é a da seção 5.5 da especificação.
  - Cada resposta é marcada "Gerado por IA" e pode ser salva no caderno.
  - Sem servidor, a tela mostra "Desconectado", com diagnóstico e passos para
    resolver. Nenhuma resposta é simulada.
- Configurações: endereço do Ollama, teste de conexão, lista dos modelos
  instalados e escolha do modelo. Endereços fora da rede local são recusados.
- `npm run teste:ia -- MODELO`: teste pedagógico com o modelo real, que gera um
  relatório para avaliação humana.
- `docs/ia-local.md`.
- Testes do cliente, dos modos, da segurança e das telas, com um Ollama
  simulado. Total: 218 testes.
- Teste de integração com um Ollama real (0.40.25) em servidor na nuvem:
  conexão, streaming e "Parar" funcionaram. O modelo minúsculo usado só para
  esse teste foi reprovado no teste pedagógico, e o resultado está registrado
  em `docs/ia-local.md`.

### Pendente
- Escolher o modelo, que depende do hardware do notebook, e rodar o teste
  pedagógico com ele.

## [0.5.0] — 2026-12-18

### Adicionado
- Etapa 5: banco local na versão 2, com migração que mantém as respostas da 0.4.0.
- Caderno:
  - criar, editar, buscar e apagar anotações (apagar pede confirmação);
  - salvamento automático;
  - ligação opcional a uma aula e a um conceito;
  - botões "Anotar sobre esta aula" e "Anotar sobre este conceito".
- Progresso:
  - o app registra cada abertura de aula;
  - botão "Marcar como concluída" nas aulas;
  - página Progresso com resumo em números simples, situação de cada aula e
    histórico recente. Não há pontuação.
- Início: cartão "Continuar de onde parou", com a última aula e o último
  rascunho de exercício.
- Configurações:
  - exportar backup em JSON;
  - restaurar backup, com validação, resumo e confirmação;
  - apagar todos os dados;
  - informação de armazenamento e pedido de armazenamento persistente.
- Testes do banco, da migração, do backup e dos fluxos de tela. Total: 175 testes.

### Alterado
- O indicador de salvamento virou um componente reutilizado por exercícios e
  anotações.

## [0.4.0] — 2026-12-17

### Adicionado
- Etapa 4: seis exercícios reflexivos, um para cada foco da especificação. O
  primeiro é o exemplo da especificação sobre hedonismo, niilismo e responsabilidade.
- Cada exercício pede tese, justificativa, objeção e resposta à objeção, além de
  perguntas próprias do tema.
- Respostas salvas automaticamente no aparelho (IndexedDB, biblioteca `idb`),
  com indicação de "salvo", "salvando" e erro com botão para tentar de novo.
- Ao concluir:
  - retorno estrutural, que verifica só a forma e diz claramente que não avalia
    as ideias;
  - autoavaliação com os critérios da seção 4.1, que também fica salva;
  - perspectivas para comparar e armadilhas conceituais;
  - histórico de até 10 versões concluídas.
- Apagar a resposta pede confirmação.
- A lista de exercícios mostra o andamento (não iniciado, em andamento,
  concluído), e as aulas mostram seus exercícios.
- `docs/dados-locais.md` e seção de exercícios em `docs/conteudo.md`.
- Testes do banco local, do retorno, do conteúdo dos exercícios e do fluxo
  completo, incluindo a falha de armazenamento. Total: 141 testes.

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
