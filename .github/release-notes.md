## Filosofia vVERSAO

Aplicativo pessoal de estudo de filosofia. Ainda está em desenvolvimento, por isso é uma pré-versão.

### Como usar (Linux Mint)
1. Baixe o **`filosofia-vVERSAO.zip`** em *Assets*, logo abaixo.
2. Extraia o arquivo.
3. No Terminal, dentro da pasta extraída, rode: `./abrir-filosofia.sh`
4. O navegador abre em `http://localhost:8765`. Deixe o terminal aberto enquanto usa o app. Para fechar, aperte `Ctrl + C`.

Precisa só do **Python 3**, que já vem no Linux Mint. Não precisa de Node.js nem de internet. O app fica acessível **apenas neste computador**.

### O que tem
- Biblioteca com 6 aulas, busca e filtros, e dicionário com 18 termos.
- Questão do dia.
- 6 exercícios reflexivos, com respostas salvas no aparelho.
- Caderno de anotações, progresso e histórico, e "Continuar de onde parou".
- Backup em JSON: exportar e restaurar.
- **Professor de IA** (opcional) com o Ollama local e 5 modos:
  1. Instale o Ollama: `curl -fsSL https://ollama.com/install.sh | sh`
  2. Baixe o modelo: `ollama pull llama3.2:3b` (2,0 GB)
  3. No app, vá em **Configurações → Professor de IA → Testar conexão**.

### Avisos
- O conteúdo das aulas é um **rascunho escrito com IA, aguardando revisão humana**. As referências estão marcadas como "a verificar".
- No notebook atual (i5-2410M, sem placa de vídeo compatível), cada resposta da IA pode levar de **1 a 3 minutos**. Essa é uma estimativa: a velocidade ainda não foi medida no notebook.
- Testado no Chromium, em servidor Linux. **Ainda não foi testado no seu notebook.**
- **Ainda não há APK para celular.** Ele vem na Etapa 9.
- Seus dados ficam no navegador, no endereço `localhost:8765`. Faça backups pela tela Configurações.
