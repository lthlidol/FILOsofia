import type { LessonBody } from '../../../types/content'

const lesson: LessonBody = {
  intro: [
    'O utilitarismo é uma teoria ética segundo a qual a ação correta é aquela que produz as melhores consequências — em sua forma clássica, o maior bem-estar total para todos os afetados. Ele é o exemplo mais conhecido de consequencialismo: a família de teorias que avalia ações pelos seus resultados.',
    'Duas ideias o tornam atraente: a imparcialidade (o bem-estar de cada pessoa conta igualmente) e a preocupação com efeitos reais, e não apenas com intenções ou regras.',
  ],
  deep: [
    {
      heading: 'Bentham: o princípio da utilidade',
      paragraphs: [
        'Jeremy Bentham abre sua Introdução aos princípios da moral e da legislação (1789) afirmando que a natureza colocou a humanidade sob o governo de dois senhores, a dor e o prazer. O princípio da utilidade aprova ou desaprova uma ação conforme ela aumente ou diminua a felicidade dos envolvidos.',
        'Bentham propôs avaliar prazeres e dores por critérios como intensidade, duração, certeza, proximidade, fecundidade, pureza e extensão (o número de pessoas afetadas). Esse procedimento ficou conhecido como "cálculo felicífico".',
      ],
    },
    {
      heading: 'Mill: qualidade dos prazeres',
      paragraphs: [
        'John Stuart Mill, em O utilitarismo (1861), defendeu que os prazeres diferem não só em quantidade, mas também em qualidade: prazeres intelectuais, morais e estéticos seriam superiores aos meramente corporais. Ele argumenta que seria melhor ser um ser humano insatisfeito do que um porco satisfeito.',
        'Críticos perguntam se essa distinção de qualidade ainda é hedonista, ou se introduz um critério de valor que não se reduz ao prazer.',
      ],
    },
    {
      heading: 'Utilitarismo de atos e de regras',
      paragraphs: [
        'No utilitarismo de atos, avalia-se cada ação individual pelas suas consequências. No utilitarismo de regras, avalia-se se seguir uma regra geral (como "não mentir") produz melhores resultados; a ação correta é a que segue a melhor regra. A segunda versão tenta responder a objeções sobre justiça, mas enfrenta a pergunta: e se quebrar a regra, neste caso, produzir resultado melhor?',
      ],
    },
    {
      heading: 'Principais objeções',
      paragraphs: [
        'Justiça e direitos: em certos casos imaginários, sacrificar um inocente produziria mais bem-estar total. Se o utilitarismo aprovasse isso, pareceria violar algo que consideramos inegociável.',
        'Separação das pessoas: John Rawls, em Uma teoria da justiça (1971), criticou o utilitarismo clássico por somar o bem-estar de todos como se fosse de um único indivíduo, sem levar a sério a distinção entre as pessoas.',
        'Exigência excessiva: Peter Singer, utilitarista, argumentou em "Fome, riqueza e moralidade" (1972) que, se podemos evitar algo muito ruim sem sacrificar nada de importância moral comparável, devemos fazê-lo — o que implicaria doar muito mais do que costumamos. Para uns, isso é uma virtude da teoria; para outros, uma redução ao absurdo.',
        'Medição: é possível medir e comparar o bem-estar de pessoas diferentes?',
      ],
    },
  ],
  context: [
    'O utilitarismo clássico nasceu na Inglaterra entre o fim do século XVIII e o século XIX, em meio à Revolução Industrial e a debates sobre reforma de leis e instituições. Bentham escreveu sobre reforma penal e legislação; Mill defendeu a liberdade individual e os direitos das mulheres, em A sujeição das mulheres (1869).',
  ],
  examples: [
    'Em uma campanha de vacinação com doses limitadas, decidir quem recebe primeiro pensando em salvar o maior número de vidas é um raciocínio de tipo utilitarista.',
    'Ao planejar o trânsito de uma cidade, comparar o tempo economizado por milhares de motoristas com o incômodo para os moradores de uma rua.',
    'Decidir doar parte da renda para a instituição que salva mais vidas por real doado.',
  ],
  relations: [
    {
      lesson: 'hedonismo-epicuro',
      title: 'Hedonismo',
      text: 'O utilitarismo de Bentham é hedonista quanto ao que conta como bem-estar. Mas há versões que medem o bem-estar pela satisfação de preferências, e não pelo prazer.',
    },
    {
      title: 'Ética do dever (deontologia)',
      text: 'Teorias deontológicas, como a de Kant, sustentam que certas ações são proibidas ou obrigatórias independentemente das consequências. O contraste entre as duas abordagens é um dos debates centrais da ética.',
    },
    {
      title: 'Ética das virtudes',
      text: 'Em vez de perguntar "qual ação produz o melhor resultado?", a ética das virtudes pergunta "que tipo de pessoa devo ser?".',
    },
  ],
  quotes: [],
  questions: [
    'Um médico poderia salvar cinco pacientes usando órgãos de um paciente saudável. Um utilitarista de atos teria de aprovar isso? Como um utilitarista de regras poderia responder?',
    'É possível comparar o prazer ou o sofrimento de pessoas diferentes? Que problemas práticos e teóricos surgem?',
    'Se doar boa parte da sua renda salvaria vidas, um utilitarista diria que você deve fazê-lo. A moral pode exigir tanto? Defenda uma posição e responda a uma objeção.',
  ],
  references: [
    { author: 'Jeremy Bentham', title: 'Uma introdução aos princípios da moral e da legislação', detail: '1789; caps. I e IV', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'John Stuart Mill', title: 'O utilitarismo', detail: '1861 (em revista), livro em 1863; caps. 2 e 5', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'John Stuart Mill', title: 'A sujeição das mulheres', detail: '1869', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Peter Singer', title: 'Famine, Affluence, and Morality', detail: 'Philosophy & Public Affairs, v. 1, n. 3, 1972', kind: 'comentario', status: 'a-verificar' },
    { author: 'John Rawls', title: 'Uma teoria da justiça', detail: '1971; seção sobre o utilitarismo clássico', kind: 'comentario', status: 'a-verificar' },
  ],
}

export default lesson
