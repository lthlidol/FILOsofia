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

3. **Escolha do modelo: aguardando o seu hardware.** A especificação proíbe
   escolher o modelo antes de conhecer RAM, processador, placa de vídeo, espaço
   em disco e sistema operacional. Depois disso, este documento registrará o
   nome exato, a tag, o tamanho, a licença, o comando de instalação e as
   limitações observadas.
4. Com o modelo definido, o comando de instalação será:

   ```bash
   ollama pull NOME-DO-MODELO
   ```

5. Teste fora do app, direto no terminal:

   ```bash
   ollama run NOME-DO-MODELO "Explique hedonismo em 3 frases, em português."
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
| **Modelo para o projeto** | **não escolhido**: depende do hardware do seu notebook |
| **Qualidade pedagógica com o modelo escolhido** | **ainda não avaliada** |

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
