# Dados guardados no aparelho

O app guarda dados apenas no **IndexedDB** do navegador ou do aplicativo, no
próprio aparelho. Nada é enviado para a internet.

## O que é guardado (versão 0.4.0)

Banco `filosofia`, versão 1:

| Tabela | Chave | Conteúdo |
|---|---|---|
| `answers` | `exerciseId` | respostas aos exercícios: texto de cada parte, autoavaliação marcada, situação (`rascunho` ou `concluida`), datas e até 10 versões concluídas anteriores |

Código: `src/database/db.ts` (abertura e estrutura) e `src/database/answers.ts`
(operações).

## Salvamento

- O texto é salvo automaticamente cerca de 0,8 s depois que você para de digitar,
  e também ao sair da página.
- A tela mostra a situação do salvamento: "Alterações ainda não salvas…",
  "Salvando…" ou "Salvo neste aparelho em …".
- Se o salvamento falhar (falta de espaço, modo privado, navegador sem
  IndexedDB), aparece um erro claro com o botão "Tentar salvar de novo". O texto
  continua na tela.

## Cuidados

- Limpar os dados do navegador, ou desinstalar o app, **apaga as respostas**.
  A exportação e importação de backup está prevista para a Etapa 5.
- O navegador do notebook e o APK do celular têm bancos **separados**: as
  respostas não passam de um para o outro.

## Biblioteca usada

[`idb`](https://github.com/jakearchibald/idb) (licença ISC, cerca de 1 kB
compactado). Ela só simplifica a API nativa do IndexedDB. A Dexie, sugerida na
especificação, foi descartada por ser cerca de 30 vezes maior para o que o
projeto precisa.
