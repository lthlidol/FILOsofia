import type { LessonBody } from '../../../types/content'

const lesson: LessonBody = {
  intro: [
    'Hedonismo (do grego hēdonē, "prazer") é o nome dado a posições que atribuem ao prazer um papel central. É importante separar dois sentidos que costumam ser confundidos.',
    'O hedonismo psicológico é uma tese descritiva: afirma que, de fato, as pessoas buscam o prazer e evitam a dor. O hedonismo ético é uma tese normativa: afirma que o prazer é o único bem em si mesmo e que é ele que devemos buscar. Um não decorre automaticamente do outro: mostrar como as pessoas agem não basta para mostrar como deveriam agir.',
  ],
  deep: [
    {
      heading: 'Duas tradições antigas',
      paragraphs: [
        'Na Antiguidade, a escola cirenaica, associada a Aristipo de Cirene, costuma ser descrita como valorizando os prazeres presentes, inclusive corporais. Epicuro, que fundou em Atenas a escola conhecida como "o Jardim", propôs uma versão bem diferente.',
      ],
    },
    {
      heading: 'O prazer como ausência de perturbação',
      paragraphs: [
        'Para Epicuro, o prazer mais elevado não é a excitação intensa, mas a ausência de dor no corpo (aponia) e de perturbação na alma (ataraxia). Uma vida simples, com amigos, poucas necessidades e reflexão, seria mais prazerosa do que uma vida de excessos.',
        'Na Carta a Meneceu, ele afirma explicitamente que, ao dizer que o prazer é o fim, não se refere aos prazeres dos devassos, como alguns interpretavam mal, mas a não sofrer no corpo nem se perturbar na alma.',
      ],
    },
    {
      heading: 'Nem todo desejo merece ser satisfeito',
      paragraphs: [
        'Epicuro distingue desejos naturais e necessários (comer, abrigar-se), naturais mas não necessários (comidas sofisticadas) e desejos nem naturais nem necessários, que considera vãos (fama, riqueza ilimitada). Os últimos não têm limite e, por isso, produzem perturbação constante.',
        'Daí vem uma espécie de cálculo: às vezes é preciso recusar um prazer que traz dor maior depois, e aceitar uma dor que leva a um prazer maior. O hedonismo epicurista exige, portanto, prudência — Epicuro chega a dizer que não se vive com prazer sem viver com prudência, beleza e justiça.',
      ],
    },
    {
      heading: 'O medo da morte',
      paragraphs: [
        'Uma das maiores fontes de perturbação seria o medo da morte. O argumento epicurista: bem e mal estão na sensação; a morte é a ausência de sensação; logo, a morte não é nada para nós. Quando estamos, a morte não está; quando ela está, não estamos mais. Muitos filósofos discutem se esse argumento funciona — por exemplo, se a morte pode ser um mal por nos privar de bens futuros.',
      ],
    },
    {
      heading: 'Uma objeção: a máquina de experiências',
      paragraphs: [
        'Robert Nozick propôs um experimento mental: uma máquina que proporcionasse quaisquer experiências agradáveis que você desejasse, de modo indistinguível da realidade. Você se conectaria a ela para sempre? Se a resposta for não, isso sugeriria que valorizamos coisas além do prazer experimentado — como fazer coisas de verdade ou ser certo tipo de pessoa. Hedonistas responderam de várias formas a essa objeção, e o debate continua.',
      ],
    },
  ],
  context: [
    'Epicuro viveu no período helenístico, após a morte de Alexandre, o Grande (323 a.C.), quando as cidades gregas perderam autonomia política. Nesse contexto, várias escolas — epicuristas, estoicos, céticos — passaram a apresentar a filosofia como uma arte de viver bem.',
    'A ética de Epicuro apoiava-se numa física atomista, herdada de Demócrito: o mundo seria composto de átomos e vazio, e os deuses não interfeririam nos assuntos humanos. Em Roma, o poeta Lucrécio expôs essas ideias em Da natureza das coisas (século I a.C.).',
    'Grande parte da obra de Epicuro se perdeu. As principais fontes são três cartas e as Máximas Principais, preservadas por Diógenes Laércio, além de fragmentos e do poema de Lucrécio.',
  ],
  examples: [
    'Alguém adia uma tarefa importante para assistir a mais um episódio de uma série. A escolha busca prazer imediato, mas, pelo critério de Epicuro, pode ser ruim se trouxer ansiedade maior depois.',
    'Uma pessoa troca uma festa barulhenta por um jantar tranquilo com dois amigos próximos. Essa escolha pode ser mais "epicurista" do que a festa.',
    'Compras por impulso para "se sentir bem" podem alimentar desejos sem limite — exatamente o tipo de desejo que Epicuro considerava fonte de perturbação.',
  ],
  relations: [
    {
      lesson: 'estoicismo',
      title: 'Estoicismo',
      text: 'Epicuristas e estoicos buscavam a tranquilidade, mas por fundamentos diferentes: para os estoicos, só a virtude é um bem; para Epicuro, o bem é o prazer, e as virtudes são meios indispensáveis para alcançá-lo.',
    },
    {
      lesson: 'utilitarismo',
      title: 'Utilitarismo',
      text: 'O utilitarismo clássico de Bentham parte de uma visão hedonista do bem-estar, mas a aplica às consequências das ações para todos os afetados, e não apenas para a vida de cada um.',
    },
    {
      lesson: 'niilismo',
      title: 'Niilismo',
      text: 'O hedonismo afirma um valor — o prazer. O niilismo, em seus sentidos mais fortes, nega que existam valores objetivos. Por isso, hedonismo não implica niilismo, e o comportamento de quem busca prazer não basta para classificá-lo como niilista.',
    },
    {
      title: 'Uso popular da palavra "epicurista"',
      text: 'Hoje, "epicurista" às vezes é usado como sinônimo de quem gosta de comer e beber bem. Esse uso distorce a posição de Epicuro, que defendia moderação e simplicidade.',
    },
  ],
  quotes: [],
  questions: [
    'Uma pessoa que prefere uma noite tranquila em casa a uma festa pode ser hedonista no sentido de Epicuro? Explique usando a classificação dos desejos.',
    'Se as pessoas sempre buscam o prazer (hedonismo psicológico), segue-se que devem buscá-lo (hedonismo ético)? Que premissa faltaria para passar de uma tese à outra?',
    'Você se conectaria à máquina de experiências de Nozick? Justifique e explique como um hedonista poderia responder à sua posição.',
  ],
  references: [
    { author: 'Epicuro', title: 'Carta a Meneceu', detail: 'preservada por Diógenes Laércio, Livro X', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Epicuro', title: 'Máximas Principais', detail: 'preservadas por Diógenes Laércio, Livro X', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Diógenes Laércio', title: 'Vidas e doutrinas dos filósofos ilustres', detail: 'Livro X (Epicuro)', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Lucrécio', title: 'Da natureza das coisas (De rerum natura)', detail: 'século I a.C.', kind: 'fonte-primaria', status: 'a-verificar' },
    { author: 'Robert Nozick', title: 'Anarquia, Estado e utopia', detail: '1974; a máquina de experiências aparece no cap. 3', kind: 'comentario', status: 'a-verificar' },
  ],
}

export default lesson
