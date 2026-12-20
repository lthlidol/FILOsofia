#!/bin/sh
# Abre o app Filosofia no navegador, sem precisar de Node.js.
# Usa o Python 3 (já vem no Linux Mint) para servir os arquivos SOMENTE
# neste computador (127.0.0.1): ninguém na rede consegue acessar.
#
# A porta é sempre a mesma (8765) porque o navegador guarda seus dados
# (anotações, progresso) separados por endereço. Mudar a porta = começar vazio.

PORTA=8765
PASTA="$(cd "$(dirname "$0")" && pwd)/app"
ENDERECO="http://localhost:$PORTA/"

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 não encontrado. Instale com: sudo apt install -y python3"
  exit 1
fi

if [ ! -f "$PASTA/index.html" ]; then
  echo "Não encontrei a pasta 'app' ao lado deste script. Extraia o .zip inteiro."
  exit 1
fi

if python3 -c "import socket,sys; s=socket.socket(); sys.exit(0 if s.connect_ex(('127.0.0.1',$PORTA))==0 else 1)"; then
  echo "O app já está aberto em $ENDERECO"
  xdg-open "$ENDERECO" >/dev/null 2>&1 || true
  exit 0
fi

echo "Abrindo o Filosofia em $ENDERECO"
echo "Deixe esta janela aberta enquanto usa o app. Para fechar: Ctrl + C."
(sleep 1 && xdg-open "$ENDERECO" >/dev/null 2>&1) &
cd "$PASTA" && exec python3 -m http.server "$PORTA" --bind 127.0.0.1
