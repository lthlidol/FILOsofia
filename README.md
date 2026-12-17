# Filosofia

Aplicativo pessoal de estudo de filosofia para **Android** e **notebook**:
biblioteca de aulas, exercícios reflexivos, dicionário, caderno de anotações,
progresso e um professor de IA **opcional**, executado localmente com o Ollama.

Sem publicidade, sem assinatura, sem APIs pagas. Os dados ficam no aparelho.

> **Estado atual: visual pronto (Etapa 2) e APK para Android (Etapa 9,
> adiantada).** A navegação e as 8 seções abrem, com o visual definitivo, mas
> ainda **não há conteúdo, exercícios, anotações nem IA**. Cada tela diz
> claramente em que etapa a funcionalidade será feita. Veja o [CHANGELOG](CHANGELOG.md) e o
> [relatório da Etapa 0](docs/etapa-0-relatorio.md).

---

## O que você precisa instalar (no notebook)

| Ferramenta | Para quê | Onde obter |
|---|---|---|
| **Node.js 22 ou mais novo** | rodar e montar o app | https://nodejs.org/ |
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

## Gerar e instalar o APK (Android 7 ou mais novo)

Além do Node.js, o notebook precisa do **JDK 21** e do **Android SDK**. A forma
mais simples de ter os dois é instalar o [Android Studio](https://developer.android.com/studio).

1. Informe onde está o SDK (só na primeira vez; exemplo para Linux):

   ```bash
   echo "sdk.dir=$HOME/Android/Sdk" > android/local.properties
   ```

2. Crie a chave de assinatura (só na primeira vez). O Android não instala APK
   sem assinatura. Guarde uma cópia da chave: sem ela, não dá para atualizar o
   app sem desinstalar. Troque `SUA_SENHA` nos dois comandos:

   ```bash
   mkdir -p ~/.android-keys && keytool -genkeypair -keystore ~/.android-keys/filosofia-release.jks -alias filosofia -keyalg RSA -keysize 3072 -validity 10950 -dname "CN=Filosofia" -storepass SUA_SENHA
   ```

   ```bash
   printf 'storeFile=%s\nstorePassword=SUA_SENHA\nkeyAlias=filosofia\nkeyPassword=SUA_SENHA\n' ~/.android-keys/filosofia-release.jks > ~/.android-keys/filosofia-keystore.properties
   ```

3. Gere o APK (a primeira vez demora, porque baixa o Gradle e as bibliotecas):

   ```bash
   npm run apk
   ```

   O arquivo fica em `android/app/build/outputs/apk/release/app-release.apk`.

4. Instale de uma destas formas:
   - copie o arquivo para o celular, toque nele e permita "instalar apps
     desconhecidos" quando o Android pedir; ou
   - com a **depuração USB** ligada e o cabo conectado:

     ```bash
     adb install -r android/app/build/outputs/apk/release/app-release.apk
     ```

## Comandos disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | abre o app em modo de desenvolvimento (recarrega ao salvar) |
| `npm test` | executa os testes automáticos |
| `npm run lint` | procura erros comuns no código |
| `npm run build` | confere os tipos (TypeScript) e gera a versão final em `dist/` |
| `npm run apk` | gera o APK assinado para Android |
| `npm run preview` | abre no navegador a versão gerada pelo `build` |

## Tecnologias e por que foram escolhidas

- **React + TypeScript + Vite**: definidas na especificação; o TypeScript
  aponta erros antes de o app rodar.
- **CSS simples** (sem Tailwind): menos dependências e menos configuração.
- **Roteamento próprio por hash** (`#/biblioteca`): cerca de 40 linhas, sem
  biblioteca extra, e funciona igual no navegador, offline e dentro do APK.
- **Capacitor 8**: empacota o mesmo app web em um APK. A versão 9 exige Node.js 24.
- **Vitest + Testing Library** (apenas para desenvolvimento): testes automáticos.
- **Fontes Playfair Display e Inter guardadas no próprio app** (`@fontsource`,
  licença OFL). São cerca de 71 kB e não precisam de internet.
- **axe-core** (apenas para desenvolvimento): testes automáticos de acessibilidade.

Detalhes de cores, fontes, componentes e acessibilidade em [docs/design.md](docs/design.md).

Previstas para etapas futuras: Dexie/IndexedDB (dados locais),
service worker (offline) e Ollama (IA local, instalado à parte).

## Estrutura de pastas

```text
src/
├── components/   peças reutilizáveis (layout, cabeçalho, avisos, link)
├── pages/        uma página por seção do menu
├── styles/       estilos globais (paleta e layout)
├── router.ts     navegação por hash
├── routes.ts     lista única das seções do menu
├── App.tsx       junta o layout e a página atual
└── main.tsx      ponto de entrada
android/          projeto Android (Capacitor) que gera o APK
tests/            testes automáticos
docs/             relatórios e decisões técnicas
```

## Privacidade

Nenhum dado é enviado para a internet. Quando o professor de IA existir, as
perguntas irão apenas para o computador que você configurar na sua rede local.
