import type { LessonBody } from '../../../types/content'

const lesson: LessonBody = {
  intro: [
    'O existencialismo é uma corrente diversa, mais marcante na França em meados do século XX, que coloca no centro a existência concreta do ser humano: suas escolhas, sua liberdade, a angústia diante delas e a busca de autenticidade.',
    'Kierkegaard, no século XIX, costuma ser considerado um precursor. Heidegger influenciou fortemente o movimento, mas recusou o rótulo de existencialista. Os nomes mais associados a ele são Jean-Paul Sartre e Simone de Beauvoir. Albert Camus, embora próximo desses debates, também recusava ser chamado de existencialista.',
  ],
  deep: [
    {
      heading: 'Sartre: a existência precede a essência',
      paragraphs: [
        'Na conferência O existencialismo é um humanismo (1945), Sartre explica que, para objetos fabricados, a ideia vem antes: o artesão concebe a faca antes de fazê-la. Para o ser humano, não haveria uma natureza definida de antemão: primeiro existimos e, depois, nos definimos pelo que fazemos.',
        'Daí a ideia de que estamos "condenados a ser livres": não escolhemos ser livres, mas não podemos deixar de escolher — até não escolher é uma escolha. Com a liberdade vem a responsabilidade: ao escolher, diz Sartre, também afirmamos uma imagem de como o ser humano deveria ser.',
      ],
    },
    {
      heading: 'Má-fé',
      paragraphs: [
        'Em O ser e o nada (1943), Sartre chama de má-fé a atitude de mentir a si mesmo sobre a própria liberdade — por exemplo, agir como se fôssemos apenas um papel social ("sou garçom e pronto") ou apenas o nosso passado ("sou assim mesmo"). O exemplo do garçom que representa excessivamente o papel de garçom é um dos mais conhecidos do livro.',
      ],
    },
    {
      heading: 'Beauvoir: liberdade situada',
      paragraphs: [
        'Simone de Beauvoir, em Por uma moral da ambiguidade (1947), argumenta que a minha liberdade está ligada à liberdade dos outros: querer-se livre implica querer os outros livres. Em O segundo sexo (1949), analisa como "ser mulher" é construído por situações históricas e sociais, e não definido por uma essência fixa.',
      ],
    },
    {
      heading: 'Camus: o absurdo',
      paragraphs: [
        'Em O mito de Sísifo (1942), Camus descreve o absurdo como o confronto entre o desejo humano de sentido e clareza e o silêncio do mundo, que não oferece resposta. O absurdo não está só no ser humano nem só no mundo, mas na relação entre os dois.',
        'Camus recusa duas saídas: o suicídio e o "salto" para uma crença que daria sentido garantido. Propõe viver com lucidez, revolta, liberdade e intensidade. Sísifo, condenado a empurrar eternamente uma pedra montanha acima, torna-se a imagem dessa atitude.',
      ],
    },
    {
      heading: 'Uma resposta ao niilismo?',
      paragraphs: [
        'Sartre e Camus aceitam que não há um sentido dado de antemão, mas não concluem que nada importa. Para Sartre, a ausência de essência torna a responsabilidade maior, não menor. Críticos perguntam, porém, se valores escolhidos livremente podem ter força normativa sobre outras pessoas — e esse ponto continua em debate.',
      ],
    },
  ],
  context: [
    'O existencialismo francês ganhou força durante e após a Segunda Guerra Mundial, a ocupação alemã da França e a Resistência. Experiências de escolha extrema, guerra e reconstrução tornaram urgentes as perguntas sobre liberdade e responsabilidade.',
    'O movimento também foi literário: romances e peças, como A náusea (1938), de Sartre, e O estrangeiro (1942), de Camus, apresentaram essas ideias a um público amplo.',
  ],
  examples: [
    'Alguém diz que escolheu um curso "porque não tinha opção", embora houvesse alternativas difíceis. Sartre perguntaria se não se trata de uma forma de má-fé.',
    'A frase "sou assim mesmo" usada para justificar um comportamento que magoa outras pessoas.',
    'Uma rotina repetitiva de trabalho pode ser vivida com desespero ou, à maneira do Sísifo de Camus, com lucidez sobre a própria condição.',
  ],
  relations: [
    {
      lesson: 'niilismo',
      title: 'Niilismo',
      text: 'O existencialismo parte de uma constatação próxima à do niilismo existencial — não há sentido dado —, mas responde enfatizando liberdade, escolha e responsabilidade.',
    },
    {
      lesson: 'estoicismo',
      title: 'Estoicismo',
      text: 'O estoico aceita o que não depende dele porque confia numa ordem racional do cosmos; Camus aceita a condição humana sem essa confiança e responde com revolta lúcida.',
    },
    {
      title: 'Kierkegaard e a fé',
      text: 'Kierkegaard também enfatiza a escolha individual e a angústia, mas como caminho para a fé religiosa — justamente o tipo de "salto" que Camus recusa.',
    },
  ],
  quotes: [
    {
      text: 'A existência precede a essência.',
      author: 'Jean-Paul Sartre',
      source: 'O existencialismo é um humanismo (conferência de 1945, publicada em 1946)',
    },
    {
      text: 'É preciso imaginar Sísifo feliz.',
      author: 'Albert Camus',
      source: 'O mito de Sísifo (1942), última frase',
      note: 'A tradução da frase varia entre edições em português.',
    },
  ],
  questions: [
    'Quando alguém diz "sou assim e pronto", isso é má-fé no sentido de Sartre? Apresente uma objeção a essa leitura e responda a ela.',
    'Se não existe um sentido dado de antemão, de onde viriam as razões para agir com responsabilidade, segundo Sartre? Você considera o argumento convincente? Justifique.',
    'Compare a atitude do Sísifo de Camus com a distinção estoica entre o que depende e o que não depende de nós. Onde se aproximam e onde se afastam?',
  ],
  references: [
    { author: 'Jean-Paul Sartre', title: 'O existencialismo é um humanismo', detail: 'conferência de 1945; publicada em 1946', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Jean-Paul Sartre', title: 'O ser e o nada', detail: '1943; parte I, capítulo sobre a má-fé', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Albert Camus', title: 'O mito de Sísifo', detail: '1942', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Simone de Beauvoir', title: 'Por uma moral da ambiguidade', detail: '1947', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Simone de Beauvoir', title: 'O segundo sexo', detail: '1949', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Martin Heidegger', title: 'Carta sobre o humanismo', detail: '1946, publicada em 1947', kind: 'fonte-primaria', status: 'a-verificar' },
  ],
}

export default lesson
