# Filosofia

Aplicativo pessoal de estudo de filosofia para **Android** e **notebook**:
biblioteca de aulas, exercícios reflexivos, dicionário, caderno de anotações,
progresso e um professor de IA **opcional**, executado localmente com o Ollama.

Sem publicidade, sem assinatura, sem APIs pagas. Os dados ficam no aparelho.

> **Estado atual: Etapa 6 — IA local.** Já funcionam a biblioteca (6 aulas,
> com busca e filtros), o dicionário (18 termos), a questão do dia,
> 6 exercícios reflexivos, o caderno, o progresso, o backup e o **professor de
> IA**, que conversa com o Ollama do seu computador usando o modelo
> **`llama3.2:3b`** ([docs/ia-local.md](docs/ia-local.md)). Sem o Ollama, a tela
> mostra "Desconectado" e nunca inventa respostas. Os dados ficam só no
> aparelho ([docs/dados-locais.md](docs/dados-locais.md)). O conteúdo é um
> **rascunho escrito com IA, aguardando revisão humana**
> ([docs/conteudo.md](docs/conteudo.md)). Ainda **não existe APK** (Etapa 9).
> Veja o [CHANGELOG](CHANGELOG.md).

## Como obter o app (sem programar)

Baixe o arquivo `filosofia-vX.Y.Z.zip` da página **Releases**:
https://github.com/lthlidol/FILOsofia/releases

1. Extraia o `.zip`.
2. No Terminal, dentro da pasta extraída, rode o comando abaixo.
3. O navegador abre em `http://localhost:8765`. Deixe o terminal aberto
   enquanto usa o app e aperte `Ctrl + C` para fechar.

```bash
./abrir-filosofia.sh
```

Precisa só do **Python 3**, que já vem no Linux Mint. O app fica acessível
**apenas neste computador** (`127.0.0.1`). Ainda não há APK para celular
(Etapa 9). O passo a passo completo está no `LEIA-ME.txt` dentro do `.zip`.

Para gerar o pacote a partir do código: `npm run empacotar`. O arquivo sai em
`release/`.

Como o `.zip` chega à página Releases (automação `Release`):

- **Criando o release pelo GitHub** (Releases → *Draft a new release* →
  *Publish release*): o `.zip` é testado, gerado e anexado sozinho em alguns
  minutos. Se o release estiver sem descrição, ele recebe as instruções de uso.
- **Pela aba Actions** (Actions → Release → *Run workflow*):
  - com o campo *tag* vazio, cria o release `v<versão do package.json>`;
  - com uma tag preenchida, anexa o `.zip` a esse release, que já precisa existir.

## Modelo de IA

| | |
|---|---|
| Modelo | `llama3.2:3b` (digest `a80c4f17acd5`) |
| Tamanho | 3,2 bilhões de parâmetros, Q4_K_M, 2,0 GB |
| Licença | Llama 3.2 Community License (gratuita, com política de uso aceitável) |
| Instalação | `ollama pull llama3.2:3b` |
| Requisitos | cerca de 3 GB de RAM livres; processador x86-64 com AVX |
| Limitações | lento no notebook atual (estimativa: 1 a 3 min por resposta); pequenos erros de português; pode inventar fatos |

A comparação dos 5 modelos testados e os detalhes estão em
[docs/ia-local.md](docs/ia-local.md#modelo-escolhido).

---

## O que você precisa instalar (no notebook)

| Ferramenta | Para quê | Onde obter |
|---|---|---|
| **Node.js 20 ou mais novo** (recomendado: 22 LTS) | rodar e montar o app | https://nodejs.org/ |
| **Git** | baixar o código | https://git-scm.com/ |

O `npm` vem junto com o Node.js. Para conferir se está tudo instalado, abra o
terminal (no Windows: "Prompt de Comando" ou "PowerShell") e digite:

```bash
node -v
```

```bash
npm -v
```

Os dois comandos devem mostrar um número de versão.

## Como executar

1. Baixe o projeto (só na primeira vez). O comando cria a pasta `FILOsofia`:

   ```bash
   git clone https://github.com/lthlidol/FILOsofia.git
   ```

2. Entre na pasta do projeto. **Todos os comandos abaixo são executados dentro dela:**

   ```bash
   cd FILOsofia
   ```

3. Instale as dependências (só na primeira vez ou quando o `package.json` mudar):

   ```bash
   npm install
   ```

4. Inicie o modo de desenvolvimento:

   ```bash
   npm run dev
   ```

   O terminal mostrará um endereço como `http://localhost:5173/`. Abra-o no
   navegador. Para parar, volte ao terminal e aperte `Ctrl + C`.

## Comandos disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | abre o app em modo de desenvolvimento (recarrega ao salvar) |
| `npm test` | executa os testes automáticos |
| `npm run lint` | procura erros comuns no código |
| `npm run build` | confere os tipos (TypeScript) e gera a versão final em `dist/` |
| `npm run preview` | abre no navegador a versão gerada pelo `build` |

## Tecnologias e por que foram escolhidas

- **React + TypeScript + Vite**: definidas na especificação; o TypeScript
  aponta erros antes de o app rodar.
- **CSS simples** (sem Tailwind): menos dependências e menos configuração.
- **Roteamento próprio por hash** (`#/biblioteca`): cerca de 40 linhas, sem
  biblioteca extra, e funciona igual no navegador, offline e dentro do APK.
- **Vitest + Testing Library** (apenas para desenvolvimento): testes automáticos.
- **Fontes Playfair Display e Inter guardadas no próprio app** (`@fontsource`,
  licença OFL). São cerca de 71 kB e não precisam de internet.
- **idb** (~1 kB): acesso simples ao IndexedDB, o banco de dados do navegador.
  Veja [docs/dados-locais.md](docs/dados-locais.md).
- **fake-indexeddb** (apenas para desenvolvimento): banco simulado nos testes.
- **axe-core** (apenas para desenvolvimento): testes automáticos de acessibilidade.

Detalhes de cores, fontes, componentes e acessibilidade em [docs/design.md](docs/design.md).

Previstas para etapas futuras: Capacitor (APK),
service worker (offline) e Ollama (IA local, instalado à parte).

## Estrutura de pastas

```text
src/
├── components/   peças reutilizáveis (layout, botões, avisos, referências…)
├── data/         conteúdo: aulas, dicionário, filósofos, exercícios (docs/conteudo.md)
├── database/     banco de dados local, IndexedDB (docs/dados-locais.md)
├── features/     lógica de telas mais complexas (ex.: salvamento das respostas)
├── pages/        uma página por tela
├── types/        formato dos dados de conteúdo
├── utils/        funções auxiliares (busca sem acentos)
├── styles/       estilos globais (paleta e layout)
├── router.ts     navegação por hash
├── routes.ts     lista única das seções do menu
├── App.tsx       junta o layout e a página atual
└── main.tsx      ponto de entrada
tests/            testes automáticos
docs/             relatórios e decisões técnicas
```

## Privacidade

Nenhum dado é enviado para a internet. Suas respostas ficam só no aparelho
(veja [docs/dados-locais.md](docs/dados-locais.md)). Quando o professor de IA existir, as
perguntas irão apenas para o computador que você configurar na sua rede local.
