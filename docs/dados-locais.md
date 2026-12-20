# Dados guardados no aparelho

O app guarda dados apenas no **IndexedDB** do navegador ou do aplicativo, no
próprio aparelho. Nada é enviado para a internet.

## O que é guardado (versão 0.5.0)

Banco `filosofia`, versão 2:

| Tabela | Chave | Conteúdo |
|---|---|---|
| `answers` | `exerciseId` | respostas aos exercícios: texto de cada parte, autoavaliação, situação (`rascunho` ou `concluida`), datas e até 10 versões concluídas |
| `notes` | `id` | anotações do caderno: título, texto, aula e conceito ligados (opcionais), datas de criação e edição |
| `lessonProgress` | `lessonId` | primeiro e último acesso a cada aula, número de acessos e data de conclusão (se marcada) |
| `history` | número automático | registro do estudo: aula iniciada, aula concluída, exercício concluído, anotação criada (até 500 registros; os mais antigos são removidos) |

Código em `src/database/`:

- `db.ts`: abertura, estrutura e migrações;
- `answers.ts`, `notes.ts`, `progress.ts` e `history.ts`: operações;
- `backup.ts`: exportar, validar, restaurar e apagar tudo.

## Migração

Quando a estrutura muda, a versão do banco aumenta e a função `upgrade` cria só
o que falta. Quem já tinha respostas da versão 0.4.0 (banco versão 1) as mantém
ao atualizar. Há um teste para isso em `tests/local-data.test.ts`.

## Salvamento

- Respostas e anotações são salvas automaticamente cerca de 0,8 s depois que
  você para de digitar, e também ao sair da página.
- A tela mostra a situação do salvamento: "Alterações ainda não salvas…",
  "Salvando…" ou "Salvo neste aparelho em …".
- Se o salvamento falhar (falta de espaço, modo privado, navegador sem
  IndexedDB), aparece um erro claro com o botão "Tentar salvar de novo". O texto
  continua na tela.
- Se o progresso de uma aula não puder ser salvo, a aula continua funcionando e
  um aviso explica o que aconteceu.

## Backup (Configurações)

- **Exportar backup (JSON)**: baixa `filosofia-backup-AAAA-MM-DD.json` com todos
  os dados acima.
- **Restaurar a partir de um arquivo**: o arquivo é verificado antes. Se for
  inválido, de outro app ou de uma versão mais nova, aparece um erro claro e nada
  muda. Se estiver certo, o app mostra um resumo e pede confirmação.
- A restauração **substitui** os dados atuais e é feita de uma vez: se falhar no
  meio, os dados anteriores ficam como estavam.
- **Apagar todos os dados** pede confirmação.
- A seção **Armazenamento** mostra o espaço usado e permite pedir
  "armazenamento persistente", para o navegador não apagar os dados sozinho.

O backup é um arquivo de texto comum e **não é criptografado**. Guarde-o em um
lugar só seu.

## Cuidados

- Limpar os dados do navegador, ou desinstalar o app, **apaga tudo**. Exporte
  backups de vez em quando.
- O navegador do notebook e o APK do celular têm bancos **separados**. Para
  levar os dados de um para o outro, exporte em um e restaure no outro.
- No APK (Etapa 9), o download do arquivo de backup ainda precisa ser testado,
  porque o WebView do Android trata downloads de forma diferente do navegador.

## Biblioteca usada

[`idb`](https://github.com/jakearchibald/idb) (licença ISC, cerca de 1 kB
compactado). Ela só simplifica a API nativa do IndexedDB. A Dexie, sugerida na
especificação, foi descartada por ser cerca de 30 vezes maior para o que o
projeto precisa.
