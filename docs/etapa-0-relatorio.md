# Etapa 0 — Inspeção e planejamento técnico

Data: 2026-12-17.

## Ambiente de desenvolvimento inspecionado

Este é o ambiente em nuvem onde o agente trabalha, **não** o seu notebook.

| Item | Encontrado |
|---|---|
| Sistema | Linux x86_64 |
| Node.js / npm | 22.23 / 10.9 |
| Java (JDK) | OpenJDK 21 |
| Gradle | 8.14 |
| Android SDK | **ausente**, e o site de download (dl.google.com) está bloqueado na rede deste ambiente |
| RAM / CPU / disco | 15 GB / 4 núcleos / ~60 GB livres |
| Ollama | ausente (não é necessário aqui: roda no seu notebook) |

O repositório tinha apenas um `README.md` de uma linha. Nada foi apagado.

## Consequências

- O app web pode ser feito e testado aqui normalmente.
- **O APK não pode ser gerado aqui** enquanto o Android SDK não puder ser baixado.
  Há três caminhos possíveis para a Etapa 9:
  1. liberar `dl.google.com` na configuração de rede deste ambiente;
  2. gerar o APK pelo **GitHub Actions** (gratuito dentro dos limites do plano do GitHub);
  3. gerar no seu notebook com o Android Studio (instruções serão escritas na Etapa 9).
- O professor de IA (Ollama) precisa ser testado no **seu** notebook. Aqui não é
  possível medir desempenho real.

## Informações que precisamos confirmar (antes da Etapa 6)

Para escolher o modelo de IA local, preciso saber do seu notebook:

1. Sistema operacional e versão (ex.: Windows 11, Ubuntu 24.04).
2. Processador (modelo).
3. Memória RAM total.
4. Placa de vídeo dedicada? Qual e quanta memória de vídeo?
5. Espaço livre em disco.

E do celular: versão do Android e se ele e o notebook ficam na mesma rede Wi-Fi.

Nenhum modelo será escolhido antes disso.

## Plano (ordem do documento de instruções)

| Etapa | Conteúdo | Situação |
|---|---|---|
| 0 | Inspeção e plano | feita |
| 1 | Fundação executável | feita (v0.1.0) |
| 2 | Identidade visual e responsividade | feita (v0.2.0) |
| 3 | Biblioteca e conteúdo inicial | feita (v0.3.0), conteúdo em rascunho |
| 4 | Exercícios | feita (v0.4.0) |
| 5 | Banco de dados local (IndexedDB) | próxima (base criada na Etapa 4) |
| 6 | IA local (Ollama) | depende do hardware |
| 7 | Android ↔ notebook na rede local | — |
| 8 | PWA / offline | — |
| 9 | APK (Capacitor) | depende do Android SDK |
| 10 | Revisão final | — |

## Riscos

- **Conteúdo filosófico:** é a parte mais sensível. Aulas e referências precisam
  de revisão humana; o que não for confirmado será marcado "precisa de verificação".
- **Desempenho da IA:** depende totalmente do hardware do notebook.
- **Rede local:** o celular só alcança o Ollama se ambos estiverem na mesma rede
  e o Ollama aceitar conexões da rede local. Nunca será exposto à internet.
- **Tamanho do APK:** meta < 30 MB; será medido, não prometido.
