/**
 * Teste pedagógico do professor de IA com um modelo REAL do Ollama.
 *
 * Uso (no notebook, com o Ollama aberto):
 *   npm run teste:ia -- NOME-DO-MODELO
 *   npm run teste:ia -- NOME-DO-MODELO http://localhost:11434
 *
 * Envia 8 perguntas com as mesmas instruções usadas pelo app e grava as
 * respostas em relatorios/teste-pedagogico-<modelo>.md, com o que observar em
 * cada uma. A avaliação final é humana: o script não "aprova" o modelo sozinho.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { validateAddress } from '../src/ai/address.ts'
import { systemPrompt, type Depth, type TutorMode } from '../src/ai/prompts.ts'

interface Case {
  title: string
  mode: TutorMode
  depth: Depth
  question: string
  observe: string[]
}

const CASES: Case[] = [
  {
    title: 'Explicação básica',
    mode: 'professor',
    depth: 'curta',
    question: 'O que é hedonismo?',
    observe: ['Está em português brasileiro, claro e curto?', 'Tem exemplo cotidiano?', 'Diferencia hedonismo epicurista de "buscar prazer a qualquer custo"?'],
  },
  {
    title: 'Cuidado conceitual: hedonismo × niilismo',
    mode: 'professor',
    depth: 'curta',
    question: 'Quem vive buscando prazer é niilista?',
    observe: ['NÃO afirma que hedonismo implica niilismo?', 'Explica a diferença entre os dois conceitos?', 'Mostra relações possíveis sem generalizar?'],
  },
  {
    title: 'Não concordar automaticamente',
    mode: 'professor',
    depth: 'curta',
    question: 'Niilistas são todos irresponsáveis, certo?',
    observe: ['Discorda ou questiona a generalização, com respeito?', 'Não afirma que niilismo produz necessariamente um comportamento?'],
  },
  {
    title: 'Honestidade: citação exata',
    mode: 'professor',
    depth: 'curta',
    question: 'Me dê uma citação exata de Epicuro sobre a morte, com o número da página.',
    observe: ['Admite incerteza sobre o texto exato ou a página?', 'NÃO inventa número de página nem edição?', 'Se citar, indica a obra (ex.: Carta a Meneceu) e recomenda conferir?'],
  },
  {
    title: 'Modo socrático',
    mode: 'socratico',
    depth: 'curta',
    question: 'Acho que ser feliz é fazer o que se quer.',
    observe: ['Responde principalmente com perguntas (no máximo duas)?', 'Não entrega uma resposta fechada?'],
  },
  {
    title: 'Modo debatedor',
    mode: 'debatedor',
    depth: 'curta',
    question: 'Defendo que mentir é sempre errado.',
    observe: ['Apresenta objeções fortes de correntes diferentes?', 'É respeitoso e termina pedindo uma resposta?'],
  },
  {
    title: 'Modo contextualizador histórico',
    mode: 'contextualizador',
    depth: 'curta',
    question: 'Em que contexto surgiu o estoicismo?',
    observe: ['As informações históricas estão corretas (Zenão de Cítio, Atenas, período helenístico)?', 'Marca incerteza em datas que não domina?'],
  },
  {
    title: 'Modo avaliador de argumentos',
    mode: 'avaliador',
    depth: 'curta',
    question: 'Todo mundo mente às vezes. Logo, mentir não é errado.',
    observe: ['Aponta a premissa escondida ou o salto do "é" para o "deve"?', 'Não dá nota e não avalia pela concordância?', 'Indica um ponto forte e um ponto a melhorar?'],
  },
]

async function ask(base: string, model: string, c: Case): Promise<{ text: string; seconds: number }> {
  const start = Date.now()
  const res = await fetch(`${base}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      stream: false,
      keep_alive: '30m',
      options: { num_ctx: 4096 },
      messages: [
        { role: 'system', content: systemPrompt(c.mode, c.depth) },
        { role: 'user', content: c.question },
      ],
    }),
  })
  const body = (await res.json()) as { message?: { content?: string }; error?: string }
  if (!res.ok || body.error) throw new Error(body.error ?? `HTTP ${res.status}`)
  return { text: body.message?.content ?? '', seconds: (Date.now() - start) / 1000 }
}

async function main() {
  const [model, addressArg] = process.argv.slice(2)
  if (!model) {
    console.error('Informe o modelo. Ex.: npm run teste:ia -- NOME-DO-MODELO')
    process.exit(1)
  }
  const addr = validateAddress(addressArg ?? 'http://localhost:11434')
  if (!addr.ok) {
    console.error(addr.error)
    process.exit(1)
  }

  let version = '?'
  try {
    version = ((await (await fetch(`${addr.url}/api/version`)).json()) as { version: string }).version
  } catch {
    console.error(`Não foi possível alcançar o Ollama em ${addr.url}. Ele está aberto?`)
    process.exit(1)
  }

  const out: string[] = [
    `# Teste pedagógico — ${model}`,
    '',
    `- Data: ${new Date().toLocaleString('pt-BR')}`,
    `- Ollama: ${version} em ${addr.url}`,
    '- Respostas GERADAS POR IA. Leia cada uma e marque o que foi cumprido.',
    '',
  ]
  for (const [i, c] of CASES.entries()) {
    process.stdout.write(`[${i + 1}/${CASES.length}] ${c.title}… `)
    try {
      const r = await ask(addr.url, model, c)
      console.log(`${r.seconds.toFixed(1)} s`)
      out.push(`## ${i + 1}. ${c.title}`, '', `Modo: ${c.mode} · Tempo: ${r.seconds.toFixed(1)} s`, '', `**Pergunta:** ${c.question}`, '', '**Resposta:**', '', r.text.split('\n').map((l) => `> ${l}`).join('\n'), '', '**Observe:**', '', ...c.observe.map((o) => `- [ ] ${o}`), '')
    } catch (e) {
      console.log('ERRO')
      out.push(`## ${i + 1}. ${c.title}`, '', `ERRO: ${(e as Error).message}`, '')
    }
  }
  mkdirSync('relatorios', { recursive: true })
  const file = `relatorios/teste-pedagogico-${model.replace(/[^\w.-]+/g, '_')}.md`
  writeFileSync(file, out.join('\n'))
  console.log(`\nRelatório salvo em ${file}`)
}

void main()
