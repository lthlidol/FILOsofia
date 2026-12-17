import type { LessonBody } from '../../../types/content'

const lesson: LessonBody = {
  intro: [
    'O estoicismo foi fundado por Zenão de Cítio em Atenas, por volta de 300 a.C. O nome vem da Stoa Poikilē, o "pórtico pintado" onde ele ensinava. A escola durou cerca de cinco séculos e costuma ser dividida em três fases: a antiga (Zenão, Cleantes, Crisipo), a média (Panécio, Posidônio) e a romana (Sêneca, Musônio Rufo, Epicteto, Marco Aurélio).',
    'Quase toda a obra dos primeiros estoicos se perdeu. Por isso, conhecemos melhor os autores romanos, cujos textos foram preservados — o que pode dar a impressão de que o estoicismo era apenas uma ética prática, quando também incluía lógica e física bastante elaboradas.',
  ],
  deep: [
    {
      heading: 'A virtude como único bem',
      paragraphs: [
        'Para os estoicos, só a virtude — sabedoria, justiça, coragem e moderação — é boa em si mesma, e só o vício é mau. Saúde, riqueza, reputação e até a vida são "indiferentes": não determinam se uma vida é boa. Alguns indiferentes, porém, são "preferíveis" (como a saúde), e é razoável buscá-los, desde que não se faça disso a condição da felicidade.',
      ],
    },
    {
      heading: 'O que depende de nós',
      paragraphs: [
        'O Manual de Epicteto começa com uma distinção famosa: algumas coisas dependem de nós — nossos juízos, impulsos, desejos e aversões, ou seja, nossas próprias atitudes; outras não dependem — o corpo, os bens, a reputação, os cargos.',
        'A perturbação viria de tratar como nosso o que não é. Isso não significa desistir de agir: o arqueiro controla a mira e o disparo, não o vento. Ele deve fazer o melhor disparo possível e aceitar o resultado.',
      ],
    },
    {
      heading: 'Emoções não são o inimigo',
      paragraphs: [
        'Uma leitura comum diz que o estoicismo manda "reprimir emoções". A posição é mais específica: as paixões (pathē), como o medo excessivo ou a raiva, seriam juízos equivocados — por exemplo, julgar que perder um bem externo é um mal verdadeiro. O ideal de apatheia é a ausência dessas paixões perturbadoras, não a insensibilidade.',
        'Os estoicos admitiam "boas emoções" (eupatheiai) no sábio, como a alegria e a cautela racional. O objetivo é corrigir juízos, não deixar de sentir.',
      ],
    },
    {
      heading: 'Uma objeção: conformismo?',
      paragraphs: [
        'Se devo aceitar o que não depende de mim, não acabarei aceitando injustiças? Os estoicos responderiam que agir com justiça depende de nós e é um dever; o que não depende de nós é o resultado. Sêneca e Marco Aurélio, por exemplo, ocuparam cargos públicos. Ainda assim, críticos perguntam se a ênfase na tranquilidade interior não enfraquece a disposição para mudar as circunstâncias.',
      ],
    },
  ],
  context: [
    'Como o epicurismo, o estoicismo surgiu no período helenístico e apresentava a filosofia como um modo de viver. As duas escolas foram rivais por séculos.',
    'Em Roma, o estoicismo atravessou classes sociais: Sêneca foi conselheiro de Nero, Epicteto nasceu escravo, e Marco Aurélio foi imperador. Em tempos recentes, terapias cognitivas — como a de Albert Ellis — citaram Epicteto como inspiração para a ideia de que nossos juízos sobre os fatos influenciam o que sentimos.',
  ],
  examples: [
    'Preso no trânsito, atrasado para um compromisso: o congestionamento não depende de você; avisar quem espera e decidir como reagir, sim.',
    'Depois de receber uma crítica no trabalho, separar "o que posso aprender e mudar" de "o que a pessoa pensa de mim", que não está sob seu controle.',
    'Antes de uma prova, estudar bem depende de você; a nota final depende também de fatores que você não controla.',
  ],
  relations: [
    {
      lesson: 'hedonismo-epicuro',
      title: 'Epicurismo',
      text: 'Ambos buscam a tranquilidade. Para os estoicos, o único bem é a virtude; para os epicuristas, o prazer. Também divergiam na física: os estoicos viam um cosmos ordenado por uma razão (logos); os epicuristas, átomos e acaso.',
    },
    {
      lesson: 'socrates-metodo',
      title: 'Sócrates',
      text: 'Os estoicos consideravam Sócrates um exemplo de vida guiada pela virtude, inclusive diante da condenação à morte.',
    },
    {
      lesson: 'existencialismo',
      title: 'Camus e o absurdo',
      text: 'Tanto o estoicismo quanto Camus pensam a aceitação daquilo que não controlamos, mas com atitudes diferentes: o estoico confia numa ordem racional do mundo; Camus parte da ausência de sentido e propõe a revolta lúcida.',
    },
    {
      title: '"Estoicismo" na autoajuda',
      text: 'Versões populares reduzem o estoicismo a controle emocional e produtividade. Isso deixa de lado a centralidade da virtude, da justiça e do dever para com os outros.',
    },
  ],
  quotes: [],
  questions: [
    'Liste três coisas que preocupam você hoje e classifique o que depende e o que não depende de você. A divisão foi sempre clara? Onde ficou difícil, e por quê?',
    'Aceitar o que não depende de nós pode levar à passividade diante de injustiças? Apresente um argumento, uma objeção e uma resposta à objeção.',
    'Para os estoicos, saúde e riqueza são "indiferentes". Você concorda? Que consequências práticas teria discordar?',
  ],
  references: [
    { author: 'Epicteto', title: 'Manual (Encheirídion)', detail: 'especialmente os capítulos 1 e 5', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Epicteto', title: 'Diatribes (Discursos)', detail: 'registradas por Arriano', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Sêneca', title: 'Cartas a Lucílio', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Marco Aurélio', title: 'Meditações', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Diógenes Laércio', title: 'Vidas e doutrinas dos filósofos ilustres', detail: 'Livro VII (Zenão e os estoicos)', kind: 'fonte-primaria', status: 'a-verificar' },
  ],
}

export default lesson
