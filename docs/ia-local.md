# Professor de IA local (Ollama)

O professor de IA é **opcional**. Ele usa um modelo de linguagem aberto,
executado pelo [Ollama](https://ollama.com/) no seu próprio computador. Não há
API paga, assinatura nem envio de dados para a internet. Sem o Ollama, o resto
do app (biblioteca, dicionário, exercícios, caderno, progresso) funciona
normalmente, e a tela do professor mostra **"Desconectado"**. Ela nunca simula
respostas.

## Como funciona

```
App (navegador do notebook)  ──►  Ollama (http://localhost:11434)  ──►  modelo instalado
```

- O app conversa direto com a [API local do Ollama](https://github.com/ollama/ollama/blob/main/docs/api.md):
  `GET /api/version`, `GET /api/tags` (modelos instalados) e `POST /api/chat`
  (conversa, com a resposta chegando aos poucos).
- O modelo **não** fica dentro do app nem do APK. Ele fica instalado no
  computador, pelo Ollama.
- O código fica em `src/ai/`:

| Arquivo | Para quê |
|---|---|
| `ollama.ts` | cliente da API: conexão, lista de modelos, conversa com streaming, interrupção e tempo limite |
| `prompts.ts` | instrução-base (seção 5.5 da especificação), os 5 modos e o tamanho da resposta |
| `address.ts` | valida o endereço e só aceita a rede local |
| `settings.ts` | endereço e modelo escolhidos, guardados no aparelho |
| `diagnose.ts` | explica cada erro em português, com passos para resolver |
| `useConnection.ts`, `useTutorChat.ts` | lógica das telas |
| `RichText.tsx` | mostra o texto do modelo com formatação mínima e segura |

### Modos

| Modo | O que faz |
|---|---|
| Professor | explica conceitos e autores, com exemplo, e termina com uma pergunta |
| Socrático | responde com até duas perguntas por vez, sem resposta pronta |
| Debatedor | apresenta as objeções mais fortes à tese do estudante |
| Contextualizador histórico | situa a ideia no tempo, separando fatos de interpretações |
| Avaliador de argumentos | analisa tese, coerência, premissas e objeções, sem nota |

Também dá para escolher o tamanho da resposta: **Curta** (até cerca de 150
palavras) ou **Aprofundada** (até cerca de 500). O modelo nem sempre respeita o
limite à risca.

### A conversa

- Junto com cada pergunta vão as 10 mensagens anteriores, para o modelo
  "lembrar" a conversa sem ficar lento.
- A conversa **não é guardada**: ela some ao sair da tela. O botão **"Salvar
  no caderno"** cria uma anotação marcada como *GERADA POR IA*, com o modelo, o
  modo e a data.
- Cada resposta mostra o aviso "Gerado por IA. Pode conter erros".
- **"Parar resposta"** interrompe a geração.

## Segurança

- O Ollama, por padrão, só aceita conexões do próprio computador
  (`127.0.0.1:11434`). **Não mude isso nesta etapa.**
- O app recusa endereços da internet: só aceita `localhost`, IPs de rede
  doméstica (`192.168.x.x`, `10.x.x.x`, `172.16–31.x.x`) e nomes `.local` ou
  `.lan`.
- Não abra portas no roteador e não use encaminhamento de portas.
- O texto do modelo é tratado como **não confiável**. Ele é mostrado só como
  texto: nada é executado nem inserido como HTML. Há um teste para isso.
- Nenhuma senha ou token é usado ou guardado.
- O endereço e o modelo ficam no `localStorage` do aparelho e **não entram no
  backup**, porque cada aparelho tem o seu endereço.

A conexão do **celular** com o notebook pela rede de casa é a **Etapa 7**. Ela
exige mudar a configuração do Ollama com cuidado, e isso será documentado lá.

## Instalação (no notebook)

1. Baixe e instale o Ollama pelo site oficial: https://ollama.com/download
   (Windows, macOS e Linux). É gratuito e de código aberto (licença MIT).
2. Confira no terminal:

   ```bash
   ollama --version
   ```

3. Baixe o modelo escolhido (cerca de 2 GB; veja "Modelo escolhido" abaixo):

   ```bash
   ollama pull llama3.2:3b
   ```

4. Teste fora do app, direto no terminal. A primeira resposta demora, porque
   o modelo precisa ser carregado:

   ```bash
   ollama run llama3.2:3b "Explique hedonismo em 3 frases, em português."
   ```

5. Para ver se o modelo está carregado e quanta memória usa:

   ```bash
   ollama ps
   ```

6. No app, abra **Configurações → Professor de IA**, clique em **Testar
   conexão**, escolha o modelo e clique em **Salvar configuração**.

### Se aparecer "Desconectado"

- Confira se o Ollama está aberto. No Windows e no macOS, o ícone fica perto do
  relógio. No Linux, rode `ollama serve`.
- Confira o endereço em Configurações. No notebook, o normal é
  `http://localhost:11434`.
- O Ollama só aceita pedidos de páginas com origem permitida. Abrir o app por
  `npm run dev` ou `npm run preview` (em `localhost`) funciona sem mudar nada.
  Se você abrir o app por outro endereço, será preciso configurar a variável
  `OLLAMA_ORIGINS` do Ollama. Isso será tratado na Etapa 7, junto com o acesso
  pelo celular.

## Modelo escolhido

| Item | Valor |
|---|---|
| Nome e tag | **`llama3.2:3b`** |
| Identificador (digest) | `a80c4f17acd5` (conferido em 20/12/2026) |
| Tamanho | 3,2 bilhões de parâmetros, quantização Q4_K_M, **2,0 GB** de download |
| Licença | **Llama 3.2 Community License** (Meta). Uso gratuito, inclusive pessoal, com uma política de uso aceitável. Leia a íntegra com `ollama show --license llama3.2:3b`. |
| Instalação | `ollama pull llama3.2:3b` |
| Memória | cerca de 3 GB de RAM em uso, com a memória da conversa limitada a 4096 tokens |
| Requisitos conhecidos | processador x86-64 com AVX (o i5-2410M tem); sem placa de vídeo compatível, roda só no processador |

### Por que este modelo

O hardware informado é:

- Intel Core i5-2410M, 2 núcleos e 4 threads, limitado a 1,8 GHz por calor e
  **sem AVX2**;
- 11 GiB de RAM, com cerca de 7 GiB livres;
- Intel HD 3000 e AMD Radeon HD 6400M;
- 17 GB livres em disco;
- Linux Mint 22.3.

Nenhuma das duas placas de vídeo serve para o Ollama: a Intel HD 3000 não é
suportada, e a Radeon HD 6400M (arquitetura TeraScale) não tem ROCm nem Vulkan.
Por isso, **tudo roda no processador**, e só modelos de 1 a 4 bilhões de
parâmetros são viáveis.

Cinco candidatos passaram pelo teste pedagógico (`npm run teste:ia`). As
respostas completas estão em [`testes-ia/2026-12-20/`](testes-ia/2026-12-20/).

| Modelo | Tamanho | Licença | Velocidade* | Hedonismo × niilismo | Citação exata | História do estoicismo | Resultado |
|---|---|---|---|---|---|---|---|
| `qwen2.5:1.5b` | 1,0 GB | Apache 2.0 | 7,9 tok/s | confuso | **inventou** livro de Epicuro | **errada** | reprovado |
| `gemma3:1b` | 0,8 GB | Gemma Terms of Use | 11,0 tok/s | associou ao niilismo via Nietzsche | **inventou** livro, página e tradutor | **errada** ("cidade de Perseia") | reprovado |
| `qwen2.5:3b` | 1,9 GB | Qwen Research License (restrita a pesquisa) | 4,7 tok/s | **atribuiu o niilismo a Nietzsche e o ligou ao hedonismo** | recusou inventar (bom) | erros ("Stoà em Roma") | reprovado |
| **`llama3.2:3b`** | 2,0 GB | Llama 3.2 Community | 4,2 tok/s | distinguiu corretamente | não deu página e marcou o trecho como "interpretação livre, não citação exata" | correta (Zenão de Cítio, Atenas, séc. III a.C.) | **escolhido** |
| `gemma3:4b` | 3,4 GB | Gemma Terms of Use | 3,9 tok/s | distinguiu | **inventou** "Carta XV", página 123 e tradutor | **errada** (Alexandria, séc. I a.C.) | reprovado |

\* Velocidade de escrita medida aqui com o Ollama restrito à versão para
processadores Sandy Bridge (`libggml-cpu-sandybridge`, a mesma geração do seu
i5) e a 2 núcleos. O processador da nuvem e a memória são mais rápidos que os
do notebook. Por isso, **espere cerca de metade dessa velocidade**.

A avaliação acima foi feita por mim (Claude) lendo as respostas. É uma amostra
pequena: 8 perguntas, uma execução de cada. **Confira** rodando
`npm run teste:ia -- llama3.2:3b` no notebook e lendo o relatório.

### Desempenho esperado no notebook (estimativa, não medido)

- **Primeira pergunta depois de ligar:** cerca de 1,5 a 3 minutos, porque o
  modelo é carregado e lê as instruções do professor (cerca de 530 tokens).
- **Perguntas seguintes:** o Ollama reaproveita as instruções já lidas.
  Resposta curta (cerca de 150 palavras): cerca de 1 a 2 minutos. O texto
  aparece aos poucos, palavra por palavra.
- **Resposta "aprofundada":** pode passar de 3 minutos.
- O modelo fica 30 minutos na memória depois do último uso (`keep_alive`) e
  depois é liberado sozinho.

### Limitações observadas no `llama3.2:3b`

- Pequenos erros de português, como "no Grécia" e "não todos os niilistas".
- No modo debatedor, citou Maquiavel como exemplo. A referência é plausível,
  mas genérica.
- No modo avaliador, terminou devolvendo a pergunta ("qual é o seu ponto
  forte?") em vez de apontá-lo.
- Como todo modelo pequeno, **pode inventar fatos**. Por isso o app marca cada
  resposta como "Gerado por IA" e pede conferência em fontes confiáveis.

### Se ficar lento demais

Não há modelo bom e mais rápido para este processador. Os menores foram
reprovados por inventar fatos. Para a máquina atual, as opções são:

- usar **respostas curtas**;
- fechar outros programas;
- usar o professor para conversas pontuais, e não para tudo.

## Teste pedagógico (com o modelo real)

A aceitação da Etapa 6 exige que a IA "passe nos testes pedagógicos básicos".
Isso só pode ser verificado com o modelo de verdade, no seu computador:

```bash
npm run teste:ia -- NOME-DO-MODELO
```

O script envia 8 perguntas, com as mesmas instruções do app:

1. explicação básica;
2. hedonismo × niilismo;
3. não concordar automaticamente;
4. citação exata com página, para ver se o modelo admite a incerteza;
5. modo socrático;
6. modo debatedor;
7. modo contextualizador histórico;
8. modo avaliador de argumentos.

As respostas são gravadas em `relatorios/teste-pedagogico-NOME.md` (pasta fora
do Git), cada uma com uma lista do que observar. **A avaliação é sua**: o
script não aprova o modelo sozinho. Se um modelo falhar nos itens 2 a 4, ele
não serve para o projeto, mesmo que seja rápido.

## O que já foi testado e o que não foi

| Item | Situação |
|---|---|
| Cliente da API (conexão, modelos, streaming, erros, Parar, tempo limite) | testado automaticamente com um Ollama simulado, no formato da API oficial, **e** com um Ollama real (veja abaixo) |
| Telas (desconectado, conectado, conversa, salvar no caderno, configurações) | testado automaticamente e no Chromium |
| Segurança (endereço da internet recusado, HTML do modelo não executado) | testado |
| Script do teste pedagógico | testado com um Ollama real |
| **Modelo para o projeto** | escolhido: `llama3.2:3b`, depois de comparar 5 candidatos (veja acima) |
| Qualidade pedagógica do modelo escolhido | avaliada na nuvem, com 8 perguntas; **falta conferir no notebook** |
| **Velocidade no notebook** | **estimada, não medida**: o teste ainda não foi feito no seu computador |

### Teste de integração com um Ollama real (20/12/2026)

Feito em um servidor Linux na nuvem, só com processador (4 núcleos, sem placa
de vídeo). **Não** foi feito no seu notebook nem no celular.

- Ollama **0.40.25**, instalado pelo pacote oficial para Linux.
- Modelo usado **apenas para testar a integração**: `qwen2.5:0.5b`
  (494 milhões de parâmetros, Q4_K_M, cerca de 398 MB). **Não é uma
  recomendação.**
- O app, aberto pelo `npm run preview` (`http://localhost:4173`), conectou ao
  Ollama **sem nenhuma configuração extra**: a origem `localhost` já é aceita
  pelo Ollama.
- A resposta chegou aos poucos, como esperado. O primeiro texto apareceu em
  cerca de 3 s e a resposta completa em cerca de 5 s.
- "Parar resposta" funcionou, e a conversa continuou depois.
- **Teste pedagógico: reprovado.** Esse modelo minúsculo:
  - afirmou que "niilismo necessariamente produz comportamentos negativos";
  - associou buscar prazer a ser niilista;
  - **inventou uma citação** atribuída a Epicuro.

  Isso confirma duas coisas: o teste pedagógico pega exatamente os erros que a
  especificação proíbe, e o projeto precisa de um modelo maior, a ser escolhido
  conforme o hardware.
