#!/bin/sh
# Gera release/filosofia-vX.Y.Z.zip com o app pronto (pasta app/),
# o script de abertura e o LEIA-ME.
set -e
cd "$(dirname "$0")/.."
VERSAO=$(node -p "require('./package.json').version")
NOME="filosofia-v$VERSAO"
npm run build
rm -rf "release/$NOME" "release/$NOME.zip"
mkdir -p "release/$NOME"
cp -r dist "release/$NOME/app"
cp scripts/pacote/abrir-filosofia.sh scripts/pacote/LEIA-ME.txt "release/$NOME/"
chmod +x "release/$NOME/abrir-filosofia.sh"
(cd release && zip -qr "$NOME.zip" "$NOME")
echo "Pacote: release/$NOME.zip"
